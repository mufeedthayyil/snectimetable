/* Timetable engine: pure logic, no DOM. */
const Engine = (() => {
  const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
  const DAY_FULL = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  const D = 6, P = 8, N = D * P;
  const HARD = 1000, W_POST = 30, W_BAL = 2, W_REP = 80, W_ADJ = 150;

  const aKey = (c, s) => c + '|' + s;
  const wOf = t => Math.max(1, +t.periods || 24);
  const lunchAfter = C => {
    const b = ((C.periods && C.periods.breaks) || []).find(x => x.lunch);
    return b ? +b.after : 0;
  };

  /* ---------- period times ---------- */
  const toMin = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : NaN; };
  const fmt = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  function computeTimes(start, len, breaks) {
    let t = toMin(start); if (isNaN(t)) t = 540;
    const out = [];
    for (let p = 1; p <= P; p++) {
      out.push({ s: fmt(t), e: fmt(t + len) });
      t += len;
      const b = (breaks || []).find(x => +x.after === p);
      if (b) t += +b.min || 0;
    }
    return out;
  }

  /* ---------- usthad load distribution ---------- */
  function availSlots(t) { return N - new Set(t.off || []).size; }

  function distribute(C) {
    const tById = {}; C.teachers.forEach(t => tById[t.id] = t);
    const blocks = [], errors = [];
    for (const cl of C.classes) {
      for (const sub of (cl.subjects || [])) {
        const count = +sub.periods || 0; if (!count) continue;
        const cands = (C.assign[aKey(cl.id, sub.id)] || []).filter(id => tById[id]);
        blocks.push({ classId: cl.id, subjectId: sub.id, count, cands, teacherId: null });
      }
    }
    const load = {}; C.teachers.forEach(t => load[t.id] = 0);
    blocks.forEach(b => { if (b.cands.length === 1) { b.teacherId = b.cands[0]; load[b.teacherId] += b.count; } });
    const flex = blocks.filter(b => b.cands.length > 1)
      .sort((x, y) => y.count - x.count || x.cands.length - y.cands.length);
    for (const b of flex) {
      let best = null, bs = Infinity;
      for (const id of b.cands) {
        const t = tById[id];
        let sc = (load[id] + b.count) / wOf(t);
        if (load[id] + b.count > availSlots(t)) sc += 1e6;
        if (sc < bs) { bs = sc; best = id; }
      }
      b.teacherId = best; load[best] += b.count;
    }
    /* Refine: move whole subject blocks between candidate staffs while it brings totals closer to what each usthad asked for. */
    const cost = id => {
      const t = tById[id], ask = Math.max(1, +t.periods || 24), d = load[id] - ask;
      let c = d * d / ask; const av = availSlots(t);
      if (load[id] > av) c += 1e6 + (load[id] - av) * 1000;
      return c;
    };
    for (let pass = 0; pass < 80; pass++) {
      let moved = false;
      for (const b of flex) {
        const from = b.teacherId;
        for (const to of b.cands) {
          if (to === from) continue;
          const before = cost(from) + cost(to);
          load[from] -= b.count; load[to] += b.count;
          if (cost(from) + cost(to) < before - 1e-9) { b.teacherId = to; moved = true; break; }
          load[from] += b.count; load[to] -= b.count;
        }
      }
      if (!moved) break;
    }
    const total = blocks.filter(b => b.teacherId).reduce((a, b) => a + b.count, 0);
    const eligible = new Set(); blocks.forEach(b => b.cands.forEach(id => eligible.add(id)));
    let sw = 0; eligible.forEach(id => sw += wOf(tById[id]));
    const loads = C.teachers.map(t => ({
      id: t.id, load: load[t.id],
      target: +t.periods || 0,
      avail: availSlots(t),
      days: DAYS.filter((_, d) => { let a = 0; for (let p = 0; p < P; p++) if (!(t.off || []).includes(d * P + p)) a++; return a > 0; }).length
    }));
    return { blocks, loads, total, errors };
  }

  /* ---------- per-subject placement rules: allowed days and periods ---------- */
  const maskOf = sub => { const a = sub && sub.allow; if (!Array.isArray(a) || !a.length) return null; const m = new Uint8Array(N); a.forEach(x => { if (x >= 0 && x < N) m[x] = 1; }); return m; };
  function ruleOf(sub, n) {
    const m = maskOf(sub); let capDay = Math.max(1, Math.ceil(n / D)), adjOK = false;
    if (m) {
      let days = 0, indep = 0;
      for (let d = 0; d < D; d++) { let any = 0, last = -2; for (let p = 0; p < P; p++) if (m[d * P + p]) { any = 1; if (p - last > 1) { indep++; last = p; } } days += any; }
      capDay = Math.max(1, Math.ceil(n / Math.max(1, days))); adjOK = n > indep;
    }
    return { m, capDay, adjOK };
  }
  function matchRestricted(subs) {
    const units = []; subs.forEach(sub => { const m = maskOf(sub); if (m) for (let k = 0; k < (+sub.periods || 0); k++) units.push(m); });
    const owner = new Int16Array(N).fill(-1);
    const tryU = (u, seen) => { for (let x = 0; x < N; x++) if (units[u][x] && !seen[x]) { seen[x] = 1; if (owner[x] < 0 || tryU(owner[x], seen)) { owner[x] = u; return true; } } return false; };
    let got = 0; for (let u = 0; u < units.length; u++) if (tryU(u, new Uint8Array(N))) got++;
    return { need: units.length, got };
  }

  /* ---------- validation ---------- */
  function validate(C) {
    const errors = [], warnings = [];
    if (!C.classes.length) errors.push('Add at least one class.');
    const tIds = new Set(C.teachers.map(t => t.id));
    for (const cl of C.classes) {
      const subs = cl.subjects || [];
      if (!subs.length) { errors.push(`${cl.name}: add subjects. The week needs ${N} periods.`); continue; }
      const sum = subs.reduce((a, s) => a + (+s.periods || 0), 0);
      if (sum !== N) errors.push(`${cl.name}: subjects add up to ${sum} periods, the week needs ${N}.`);
      for (const sub of subs) {
        if (!(+sub.periods)) continue;
        const c = (C.assign[aKey(cl.id, sub.id)] || []).filter(id => tIds.has(id));
        if (!c.length) errors.push(`${cl.name} · ${sub.name || 'Unnamed subject'}: no usthad assigned.`);
        const m = maskOf(sub);
        if (m) {
          const free = []; for (let x = 0; x < N; x++) if (m[x]) free.push(x);
          if (free.length < +sub.periods) errors.push(`${cl.name} · ${sub.name || 'Unnamed subject'}: needs ${sub.periods} periods but only ${free.length} are allowed. Allow more days or periods.`);
          else if (c.length) { const ok = free.filter(x => c.some(id => { const t = C.teachers.find(y => y.id === id); return t && !(t.off || []).includes(x); })).length; if (ok < +sub.periods) warnings.push(`${cl.name} · ${sub.name || 'Unnamed subject'}: the assigned staffs are on leave in too many allowed periods, so it may not fit.`); }
        }
      }
      const mt = matchRestricted(subs.filter(x => +x.periods));
      if (mt.got < mt.need) errors.push(`${cl.name}: the days and periods chosen for different subjects overlap, so they cannot all fit. Free up some periods.`);
    }
    const L = lunchAfter(C);
    if (!(L > 0 && L < P)) warnings.push('No lunch break set between periods, so the after-lunch rule is skipped.');
    const times = C.periods.times || [];
    for (let p = 0; p < P; p++) {
      const s = toMin(times[p] && times[p].s), e = toMin(times[p] && times[p].e);
      if (isNaN(s) || isNaN(e) || e <= s) { warnings.push(`Period ${p + 1} has an invalid start or end time.`); break; }
      if (p > 0 && s < toMin(times[p - 1].e)) { warnings.push(`Period ${p + 1} starts before period ${p} ends.`); break; }
    }
    let dist = null;
    if (!errors.length) {
      dist = distribute(C);
      for (const l of dist.loads) {
        const t = C.teachers.find(x => x.id === l.id);
        if (l.load > l.avail) errors.push(`${t.name} has ${l.load} periods but only ${l.avail} free slots after leaves.`);
        else if (l.load / Math.max(1, l.days) > 6.5) warnings.push(`${t.name} averages ${(l.load / Math.max(1, l.days)).toFixed(1)} periods a day.`);
        if (l.load && l.target && Math.abs(l.load - l.target) > 2) warnings.push(`${t.name} gets ${l.load} periods but you asked for ${l.target}.`);
      }
    }
    return { errors, warnings, dist };
  }

  /* ---------- analyse a finished grid ---------- */
  function analyse(C, grid) {
    const issues = [];
    const tById = {}; C.teachers.forEach(t => tById[t.id] = t);
    const cById = {}; C.classes.forEach(c => cById[c.id] = c);
    const sById = {}; C.classes.forEach(cl => (cl.subjects || []).forEach(s => sById[s.id] = s));
    const L = lunchAfter(C), needPost = L > 0 && L < P;
    const occ = {}, day = {}, post = {}, week = {};
    const slotName = s => `${DAYS[(s / P) | 0]} P${(s % P) + 1}`;
    for (const cl of C.classes) {
      const row = grid[cl.id]; if (!row) continue;
      const rep = {};
      row.forEach((cell, s) => {
        if (!cell) return;
        const t = tById[cell.t]; if (!t) return;
        if ((t.off || []).includes(s)) issues.push({ sev: 'error', text: `${t.name} is on leave at ${slotName(s)} but teaches ${cl.name}.` });
        const sb = sById[cell.s], mk = maskOf(sb);
        if (mk && !mk[s]) issues.push({ sev: 'error', text: `${cl.name} · ${sb.name || 'a subject'} is at ${slotName(s)}, outside the days and periods allowed for it.` });
        (occ[cell.t + '|' + s] = occ[cell.t + '|' + s] || []).push(cl.name);
        const d = (s / P) | 0;
        day[cell.t + '|' + d] = (day[cell.t + '|' + d] || 0) + 1;
        if (needPost && s % P >= L) post[cell.t + '|' + d] = (post[cell.t + '|' + d] || 0) + 1;
        week[cell.t] = (week[cell.t] || 0) + 1;
        const k = d + '|' + cell.s; rep[k] = (rep[k] || 0) + 1;
      });
      const tot = {}; row.forEach(c => { if (c) tot[c.s] = (tot[c.s] || 0) + 1; });
      for (const k in rep) {
        const [d, sid] = k.split('|'), cap = ruleOf(sById[sid], tot[sid] || 0).capDay;
        if (rep[k] > cap) issues.push({ sev: 'warn', text: `${cl.name}: ${sById[sid] ? sById[sid].name : 'a subject'} appears ${rep[k]} times on ${DAY_FULL[d]}.` });
      }
      for (let d = 0; d < D; d++) for (let p = 0; p < P - 1; p++) {
        const a = row[d * P + p], b = row[d * P + p + 1];
        if (a && b && a.t === b.t && !(a.s === b.s && ruleOf(sById[a.s], tot[a.s] || 0).adjOK)) issues.push({ sev: 'warn', text: `${cl.name}: ${(tById[a.t] || {}).name || 'a usthad'} has periods ${p + 1} and ${p + 2} back to back on ${DAY_FULL[d]}.` });
      }
    }
    for (const k in occ) if (occ[k].length > 1) {
      const [tid, s] = k.split('|');
      issues.push({ sev: 'error', text: `${tById[tid].name} is booked in ${occ[k].join(' and ')} at ${slotName(+s)}.` });
    }
    for (const k in day) {
      const [tid, d] = k.split('|');
      if (needPost && !post[k]) issues.push({ sev: 'warn', text: `${tById[tid].name} has no period after lunch on ${DAY_FULL[d]}.` });
      if (day[k] > 6) issues.push({ sev: 'warn', text: `${tById[tid].name} teaches ${day[k]} periods on ${DAY_FULL[d]}.` });
    }
    issues.sort((a, b) => (a.sev === b.sev ? 0 : a.sev === 'error' ? -1 : 1));
    return { issues, errors: issues.filter(i => i.sev === 'error').length, week, day };
  }

  /* ---------- simulated annealing solver ---------- */
  function Solver(C, blocks, iterations) {
    const tIdx = {}; C.teachers.forEach((t, i) => tIdx[t.id] = i);
    const cIdx = {}; C.classes.forEach((c, i) => cIdx[c.id] = i);
    const T = C.teachers.length, NC = C.classes.length;
    const L = lunchAfter(C), needPost = L > 0 && L < P;
    const subObj = {}; C.classes.forEach(cl => (cl.subjects || []).forEach(x => { subObj[x.id] = x; }));
    const subIds = [], subIdx = {};
    const ut = [], us = [], uc = [];
    const cu = C.classes.map(() => []);
    for (const b of blocks) {
      if (!b.teacherId) continue;
      if (!(b.subjectId in subIdx)) { subIdx[b.subjectId] = subIds.length; subIds.push(b.subjectId); }
      for (let k = 0; k < b.count; k++) {
        const id = ut.length;
        ut.push(tIdx[b.teacherId]); us.push(subIdx[b.subjectId]); uc.push(cIdx[b.classId]);
        cu[cIdx[b.classId]].push(id);
      }
    }
    let seed = (Math.random() * 4294967296) >>> 0;
    const rng = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const ri = n => (rng() * n) | 0;
    cu.forEach(row => { for (let i = row.length - 1; i > 0; i--) { const j = ri(i + 1); [row[i], row[j]] = [row[j], row[i]]; } });
    const rules = cu.map((row, c) => { const cnt = {}; row.forEach(u => { cnt[us[u]] = (cnt[us[u]] || 0) + 1; }); return subIds.map((sid, k) => ruleOf(subObj[sid], cnt[k] || 0)); });
    const allowM = rules.map(r => r.map(x => x.m));
    /* put units that have placement rules into their allowed slots first, then fill the rest */
    cu.forEach((row, c) => {
      if (row.length !== N) return;
      const out = new Array(N).fill(-1), rest = [], restricted = row.filter(u => allowM[c][us[u]]);
      for (let i = restricted.length - 1; i > 0; i--) { const j = ri(i + 1); [restricted[i], restricted[j]] = [restricted[j], restricted[i]]; }
      restricted.sort((a, b) => { const fa = allowM[c][us[a]].reduce((x, y) => x + y, 0), fb = allowM[c][us[b]].reduce((x, y) => x + y, 0); return fa - fb; });
      restricted.forEach(u => { const m = allowM[c][us[u]], free = []; for (let x = 0; x < N; x++) if (m[x] && out[x] < 0) free.push(x); if (free.length) out[free[ri(free.length)]] = u; else rest.push(u); });
      row.filter(u => !allowM[c][us[u]]).forEach(u => rest.push(u));
      for (let i = rest.length - 1; i > 0; i--) { const j = ri(i + 1); [rest[i], rest[j]] = [rest[j], rest[i]]; }
      let r = 0; for (let x = 0; x < N; x++) if (out[x] < 0) out[x] = rest[r++];
      for (let x = 0; x < N; x++) row[x] = out[x];
    });
    const off = new Uint8Array(T * N);
    C.teachers.forEach((t, i) => (t.off || []).forEach(s => { if (s >= 0 && s < N) off[i * N + s] = 1; }));
    const load = new Int16Array(T); ut.forEach(t => load[t]++);
    const tg = new Float64Array(T * D);
    for (let t = 0; t < T; t++) {
      const a = []; let sum = 0;
      for (let d = 0; d < D; d++) { let c = 0; for (let p = 0; p < P; p++) if (!off[t * N + d * P + p]) c++; a.push(c); sum += c; }
      for (let d = 0; d < D; d++) tg[t * D + d] = sum ? load[t] * a[d] / sum : 0;
    }
    const occ = new Int16Array(T * N), dayCnt = new Int16Array(T * D), postCnt = new Int16Array(T * D);
    const add = (t, s) => { occ[t * N + s]++; const d = (s / P) | 0; dayCnt[t * D + d]++; if (s % P >= L) postCnt[t * D + d]++; };
    const rem = (t, s) => { occ[t * N + s]--; const d = (s / P) | 0; dayCnt[t * D + d]--; if (s % P >= L) postCnt[t * D + d]--; };
    cu.forEach(row => row.forEach((u, s) => add(ut[u], s)));

    const clash = (t, s) => { const o = occ[t * N + s]; return o > 1 ? (o - 1) * HARD : 0; };
    const td = (t, d) => {
      if (!load[t]) return 0;
      const n = dayCnt[t * D + d], g = tg[t * D + d];
      let c = (n - g) * (n - g) * W_BAL;
      if (needPost && n > 0 && postCnt[t * D + d] === 0) c += W_POST;
      return c;
    };
    const capOf = rules.map(r => Int16Array.from(r, x => x.capDay)), adjOk = rules.map(r => r.map(x => x.adjOK));
    const cds = (c, d, sub) => {
      let k = 0; const row = cu[c];
      for (let p = 0; p < P; p++) if (us[row[d * P + p]] === sub) k++;
      return k > capOf[c][sub] ? (k - capOf[c][sub]) * W_REP : 0;
    };
    const adj = (c, d) => {
      const row = cu[c]; let k = 0;
      for (let p = 0; p < P - 1; p++) { const x = row[d * P + p], y = row[d * P + p + 1]; if (ut[x] === ut[y] && !(us[x] === us[y] && adjOk[c][us[x]])) k++; }
      return k * W_ADJ;
    };
    const aff = (c, a, b) => {
      const row = cu[c], ua = row[a], ub = row[b];
      const ta = ut[ua], tb = ut[ub], sa = us[ua], sb = us[ub];
      const da = (a / P) | 0, db = (b / P) | 0;
      let s = 0;
      if (allowM[c][sa] && !allowM[c][sa][a]) s += HARD * 3;
      if (allowM[c][sb] && !allowM[c][sb][b]) s += HARD * 3;
      if (off[ta * N + a]) s += HARD;
      if (off[tb * N + b]) s += HARD;
      s += clash(ta, a) + clash(ta, b);
      if (tb !== ta) s += clash(tb, a) + clash(tb, b);
      s += td(ta, da); if (db !== da) s += td(ta, db);
      if (tb !== ta) { s += td(tb, da); if (db !== da) s += td(tb, db); }
      s += adj(c, da); if (db !== da) s += adj(c, db);
      s += cds(c, da, sa); if (sb !== sa) s += cds(c, da, sb);
      if (db !== da) { s += cds(c, db, sa); if (sb !== sa) s += cds(c, db, sb); }
      return s;
    };
    const swap = (c, a, b) => {
      const row = cu[c], ua = row[a], ub = row[b];
      rem(ut[ua], a); rem(ut[ub], b);
      row[a] = ub; row[b] = ua;
      add(ut[ub], a); add(ut[ua], b);
    };
    const full = () => {
      let s = 0;
      for (let t = 0; t < T; t++) { for (let x = 0; x < N; x++) s += clash(t, x); for (let d = 0; d < D; d++) s += td(t, d); }
      cu.forEach((row, c) => {
        row.forEach((u, x) => { if (off[ut[u] * N + x]) s += HARD; const mk = allowM[c][us[u]]; if (mk && !mk[x]) s += HARD * 3; });
        for (let d = 0; d < D; d++) { s += adj(c, d); for (let sub = 0; sub < subIds.length; sub++) s += cds(c, d, sub); }
      });
      return s;
    };

    let cost = full(), iter = 0, snapCost = Infinity, snap = null;
    const T0 = 40, T1 = 0.25;
    const total = iterations;
    const self = {
      total, get iter() { return iter; }, get done() { return iter >= total; },
      step(n) {
        for (let i = 0; i < n && iter < total; i++) {
          const frac = iter / total;
          const temp = T0 * Math.pow(T1 / T0, frac);
          iter++;
          const c = ri(NC), a = ri(N), b = ri(N);
          if (a === b) continue;
          const row = cu[c]; if (row.length !== N) continue;
          const ua = row[a], ub = row[b];
          if (ut[ua] === ut[ub] && us[ua] === us[ub]) continue;
          const before = aff(c, a, b);
          swap(c, a, b);
          const dl = aff(c, a, b) - before;
          if (dl <= 0 || rng() < Math.exp(-dl / temp)) {
            cost += dl;
            if (frac > 0.6 && cost < snapCost) { snapCost = cost; snap = cu.map(r => Int16Array.from(r)); }
          } else swap(c, a, b);
        }
      },
      result() {
        const rows = (snap && snapCost < cost) ? snap : cu;
        const grid = {};
        C.classes.forEach((cl, ci) => {
          grid[cl.id] = Array.from(rows[ci], u => ({ s: subIds[us[u]], t: C.teachers[ut[u]].id }));
        });
        return grid;
      }
    };
    return self;
  }

  function iterationsFor(C) {
    const n = C.classes.length * N;
    return Math.max(400000, Math.min(2000000, 3500 * n));
  }

  /* run to completion synchronously (tests) */
  function generateSync(C, iters) {
    const v = validate(C); if (v.errors.length) return { ok: false, v };
    let best = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const s = Solver(C, v.dist.blocks, iters || iterationsFor(C));
      s.step(s.total);
      const grid = s.result(), analysis = analyse(C, grid);
      if (!best || analysis.errors < best.analysis.errors || (analysis.errors === best.analysis.errors && analysis.issues.length < best.analysis.issues.length)) best = { ok: true, v, grid, analysis };
      if (!best.analysis.errors) break;
    }
    return best;
  }

  return { maskOf, ruleOf, DAYS, DAY_FULL, D, P, N, aKey, wOf, lunchAfter, toMin, fmt, computeTimes, availSlots, distribute, validate, analyse, Solver, iterationsFor, generateSync };
})();
if (typeof module !== 'undefined') module.exports = Engine;
