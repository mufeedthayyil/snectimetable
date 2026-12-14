(function () {
'use strict';
const E = Engine, D = E.D, P = E.P, N = E.N;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LOGO = 'data:image/png;base64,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';
const root = () => document.documentElement;
function curTheme() {
  try {
    const t = root().getAttribute('data-theme'); if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch (e) { return 'light'; }
}
try { const t = localStorage.getItem('snec-theme'); if (t === 'dark' || t === 'light') root().setAttribute('data-theme', t); } catch (e) {}
function themeBtn() {
  const to = curTheme() === 'dark' ? 'light' : 'dark', tip = 'Switch to ' + to + ' theme';
  return `<button class="themebtn" data-act="theme" aria-label="${tip}" title="${tip}"><svg class="sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></button>`;
}
function toggleTheme() {
  const r = root(), next = curTheme() === 'dark' ? 'light' : 'dark';
  r.classList.add('theming'); r.setAttribute('data-theme', next);
  try { localStorage.setItem('snec-theme', next); } catch (e) {}
  const to = next === 'dark' ? 'light' : 'dark', tip = 'Switch to ' + to + ' theme';
  document.querySelectorAll('.themebtn').forEach(b => { b.setAttribute('aria-label', tip); b.title = tip; });
  setTimeout(() => r.classList.remove('theming'), 600);
}
const hueOf = str => { let h = 7; for (const ch of String(str)) h = (h * 31 + ch.codePointAt(0)) % 360; return h; };
const initials = name => { const w = String(name).split(/\s+/).filter(Boolean); return (Array.from(w[0] || '?')[0] + (w[1] ? Array.from(w[1])[0] : '')).toUpperCase(); };
const uid = () => 'x' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);
const ROLES = [['Principal', 10], ['Vice Principal', 14], ['Head of Department', 18], ['Usthad', 24], ['Guest / part-time', 12]];
const roleDef = r => (ROLES.find(x => x[0] === r) || [0, 24])[1];
const roleShort = r => ({ 'Principal': 'Principal', 'Vice Principal': 'Vice Principal', 'Head of Department': 'HOD', 'Usthad': 'Usthad', 'Guest / part-time': 'Guest' }[r] || r);
const DAY_AR = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
const STEPS = [['periods', 'Day structure'], ['classes', 'Classes & subjects'], ['teachers', 'Staffs & leaves'], ['assign', 'Assign staffs'], ['generate', 'Generate'], ['print', 'View & print']];

let colleges = {}, C = null, curId = null, view = 'home', step = 'periods';
const ui = { openS: '', edit: false, sel: null, swap: false, edSub: '', edT: '', tab: 'whole', cls: '', tch: '', openT: '', paper: 'a4', confirm: '', remote: false, slow: false, gen: null, legend: false };
const caps = { db: null, dl: null, loaded: false, isOwner: false, canEdit: false, canWrite: true, mode: 'local' };
let dirty = false, saveTimer = 0, lastJson = '', saving = Promise.resolve(), saveState = 'saved';
const BTYPES = ['Breakfast', 'Lunch Break', 'Interval'];
const own = [];
const cfg = window.SNEC_CONFIG || null;

/* ---------- model ---------- */
function normalize(o) {
  o = o || {};
  o.name = o.name || 'Untitled college'; o.year = o.year || '';
  o.dayLang = o.dayLang || 'en';
  o.periods = o.periods || {};
  const p = o.periods;
  p.start = p.start || '09:00'; p.len = +p.len || 45;
  p.breaks = Array.isArray(p.breaks) ? p.breaks : [{ after: 2, type: 'Breakfast', min: 15 }, { after: 4, type: 'Lunch Break', min: 45 }];
  { const used = new Set(), fixed = [];
    p.breaks.forEach(b => {
      let t = BTYPES.includes(b.type) ? b.type : (b.lunch || /lunch/i.test(b.label || '')) ? 'Lunch Break' : /break\s*fast/i.test(b.label || '') ? 'Breakfast' : 'Interval';
      if (used.has(t)) t = BTYPES.find(x => !used.has(x)); if (!t) return;
      used.add(t); fixed.push({ after: +b.after || 1, type: t, label: t, min: +b.min || 0, lunch: t === 'Lunch Break' });
    });
    p.breaks = fixed; }
  p.times = Array.isArray(p.times) && p.times.length === P ? p.times : E.computeTimes(p.start, p.len, p.breaks);
  o.classes = o.classes || []; o.teachers = o.teachers || []; o.assign = o.assign || {};
  o.timetable = o.timetable || null;
  /* Older saves kept subjects on a stream. Give every class its own copy, and carry its staffs and timetable cells across. */
  const oldStreams = o.streams || []; delete o.streams;
  o.classes.forEach(cl => {
    if (!Array.isArray(cl.subjects)) {
      const st = oldStreams.find(x => x.id === cl.streamId), map = {};
      cl.subjects = ((st && st.subjects) || []).map(sb => { const n = Object.assign({}, sb, { id: uid() }); map[sb.id] = n.id; return n; });
      Object.keys(map).forEach(oid => { const ok = cl.id + '|' + oid; if (o.assign[ok]) { o.assign[cl.id + '|' + map[oid]] = o.assign[ok]; delete o.assign[ok]; } });
      const g = o.timetable && o.timetable.grid && o.timetable.grid[cl.id];
      if (g) g.forEach(c => { if (c && map[c.s]) c.s = map[c.s]; });
      if (st && !cl.stream) cl.stream = st.name;
    }
    cl.stream = cl.stream || ''; delete cl.streamId;
    cl.subjects.forEach(sb => { if (Array.isArray(sb.allow)) { const a = [...new Set(sb.allow.map(Number).filter(x => Number.isInteger(x) && x >= 0 && x < N))].sort((x, y) => x - y); if (a.length) sb.allow = a; else delete sb.allow; } else delete sb.allow; });
  });
  o.teachers.forEach(t => {
    t.off = t.off || []; t.role = (!t.role || t.role === 'Usthad') ? 'Usthad' : t.role;
    if (!(+t.periods > 0)) t.periods = Math.max(1, Math.round((+t.load || 100) / 100 * 24));
    delete t.load;
  });
  return o;
}
function newCollege(name) { return normalize({ name }); }
function pack(c) {
  const o = JSON.parse(JSON.stringify(c));
  if (o.timetable && o.timetable.grid) {
    const g = {}; for (const k in o.timetable.grid) g[k] = o.timetable.grid[k].map(x => x ? x.s + '.' + x.t : '');
    o.timetable.grid = g;
  }
  return JSON.stringify(o);
}
function unpack(json) {
  const o = JSON.parse(json);
  if (o.timetable && o.timetable.grid) {
    const g = {}; for (const k in o.timetable.grid) g[k] = o.timetable.grid[k].map(x => { if (!x) return null; const i = x.indexOf('.'); return { s: x.slice(0, i), t: x.slice(i + 1) }; });
    o.timetable.grid = g;
  }
  return normalize(o);
}
function sig(c) {
  const s = JSON.stringify([c.periods.times, c.periods.breaks, c.classes, c.teachers, c.assign]);
  let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return String(h);
}
const stale = () => !!(C.timetable && C.timetable.sig !== sig(C));
const teacherOf = id => C.teachers.find(t => t.id === id);
const subjOf = id => { for (const cl of C.classes) { const x = (cl.subjects || []).find(y => y.id === id); if (x) return x; } return null; };
const sameSub = (a, b) => { const x = String(a.name || '').trim().toLowerCase(); return !!x && x === String(b.name || '').trim().toLowerCase(); };
const sumPeriods = st => (st.subjects || []).reduce((a, s) => a + (+s.periods || 0), 0);
const TITLES = /^(dr|mr|mrs|ms|prof|smt|sri|fr|sheikh|ustad|ustadh|الشيخ|الأستاذ|الاستاذ|الدكتور|د|مولانا|مولوي)$/i;
function mkCode(name, taken, len) {
  const words = String(name).replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(w => w && !TITLES.test(w));
  let c = (words.length > 1 ? words.map(w => Array.from(w)[0]).join('').slice(0, len) : Array.from(words[0] || '').slice(0, len).join('')).toUpperCase() || 'X';
  const base = c; let i = 2;
  while (taken && taken.has(c)) { c = base.slice(0, Math.max(1, len - 1)) + i; i++; }
  return c;
}
const tCode = id => { const t = teacherOf(id); return t ? t.code || '?' : '?'; };
const sCode = id => { const s = subjOf(id); return s ? (s.code || s.name.slice(0, 3).toUpperCase()) : '?'; };
const missingCount = () => {
  let n = 0;
  for (const cl of C.classes) for (const s of cl.subjects) if (+s.periods && !(C.assign[E.aKey(cl.id, s.id)] || []).some(id => teacherOf(id))) n++;
  return n;
};

/* ---------- persistence ---------- */
const LS = 'snec-timetable-v1';
const lsRead = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } };
const lsWrite = o => { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) {} };
function metaOf(c) {
  return { classes: c.classes.length, teachers: c.teachers.length, gen: c.timetable ? c.timetable.at : 0, stale: !!(c.timetable && c.timetable.sig !== sig(c)) };
}
async function persist(id, rec) {
  if (caps.mode === 'sb') { await sbSave(id, rec); return; }
  if (caps.db) await caps.db.doc('colleges/' + id).set(rec);
  else { const m = lsRead(); m[id] = rec; lsWrite(m); }
  colleges[id] = Object.assign({ id }, rec);
}
function setSave(s) { saveState = s; const el = $('#savestate'); if (el) el.replaceWith(saveEl()); }
function saveEl() {
  const d = document.createElement('span'); d.id = 'savestate';
  d.className = 'pill ' + (saveState === 'error' ? 'bad' : saveState === 'saving' ? 'warn' : 'ok');
  d.textContent = saveState === 'error' ? 'Not saved' : saveState === 'saving' ? 'Saving…' : 'Saved';
  return d;
}
function touch() { dirty = true; setSave('saving'); clearTimeout(saveTimer); saveTimer = setTimeout(flush, 700); }
function flush() {
  if (!dirty || !C) return saving;
  dirty = false;
  const id = curId, json = pack(C);
  lastJson = json; own.push(json); if (own.length > 6) own.shift();
  const rec = Object.assign({ name: C.name, json, updatedAt: Date.now() }, metaOf(C));
  saving = saving.then(async () => {
    try { await persist(id, rec); setSave(dirty ? 'saving' : 'saved'); }
    catch (e) {
      if (e && e.code === 'conflict') { ui.remote = true; setSave('error'); toast('Someone else saved first. Load their version to carry on.'); render(); }
      else { dirty = true; setSave('error'); toast('Could not save: ' + ((e && e.message) || 'unknown error')); }
    }
  });
  return saving;
}
let toastTimer = 0;
function toast(msg) {
  let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3800);
}

async function initCaps() {
  if (cfg && cfg.url && cfg.anonKey) {
    if (window.supabase && window.supabase.createClient) return sbInit();
    caps.mode = 'sb'; caps.loaded = true; view = 'auth';
    ui.err = 'The sign-in library did not load. Check your connection and reload the page.';
    return render();
  }
  const cl = window.claude;
  let user = null;
  try { user = cl && cl.use ? await cl.use('user') : null; } catch (e) {}
  try { caps.dl = cl && cl.use ? await cl.use('downloads') : null; } catch (e) {}
  try { caps.db = cl && cl.use ? await cl.use('db') : null; } catch (e) {}
  if (user) {
    try { caps.isOwner = await user.isOwner(); caps.canEdit = await user.canEdit(); const w = await user.can('data.write'); caps.canWrite = w !== false; } catch (e) {}
  }
  if (caps.db) {
    caps.mode = 'db';
    const timer = setTimeout(() => { if (!caps.loaded) { ui.slow = true; render(); } }, 10000);
    caps.db.collection('colleges').onSnapshot(snap => {
      clearTimeout(timer); ui.slow = false;
      const m = {}; snap.docs.forEach(d => { m[d.id] = Object.assign({ id: d.id }, d.data()); });
      colleges = m; caps.loaded = true;
      let banner = false;
      if (curId && colleges[curId]) {
        const r = colleges[curId];
        if (!dirty && r.json && r.json !== lastJson && !own.includes(r.json) && !snap.metadata.hasPendingWrites && !snap.metadata.fromCache && !ui.remote) { ui.remote = true; banner = true; }
      }
      if (view === 'home' || banner) render();
    }, err => { clearTimeout(timer); caps.loaded = true; ui.err = (err && err.code) || 'error'; render(); });
  } else {
    caps.mode = 'local'; colleges = lsRead(); caps.loaded = true;
    Object.keys(colleges).forEach(k => colleges[k].id = k);
  }
  caps.canManage = caps.mode === 'local' || caps.isOwner || caps.canEdit;
  caps.canWrite = caps.canWrite || caps.canManage;
  route();
}

/* ---------- Supabase: login, roles, storage ---------- */
const SB = { c: null, user: null, profile: null, chan: null, users: null, rev: {} };
const sbMsg = e => {
  const m = (e && e.message) || 'Something went wrong.';
  if (/Invalid login/i.test(m)) return 'Wrong email or password.';
  if (/already registered|already been registered/i.test(m)) return 'That email already has an account. Sign in instead.';
  if (/Email not confirmed/i.test(m)) return 'Confirm your email first. Open the link we sent you, then sign in.';
  if (/rate limit|too many/i.test(m)) return 'Too many tries. Wait a minute and try again.';
  if (/Password should be|weak/i.test(m)) return 'Choose a longer password, at least 8 characters.';
  if (/Failed to fetch|NetworkError|network/i.test(m)) return 'Could not reach the server. Check your connection and try again.';
  return m;
};
const metaFields = r => ({ classes: r.classes, teachers: r.teachers, gen: r.gen, stale: r.stale });
const rowToRec = row => {
  const m = row.meta || {};
  const rec = { id: row.id, name: row.name, classes: m.classes || 0, teachers: m.teachers || 0, gen: m.gen || 0, stale: !!m.stale };
  if (row.data !== undefined) rec.json = JSON.stringify(row.data);
  return rec;
};
async function sbInit() {
  caps.mode = 'sb'; caps.dl = null;
  SB.c = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  setTimeout(() => { if (!caps.loaded) { ui.slow = true; render(); } }, 10000);
  SB.c.auth.onAuthStateChange((ev, session) => { setTimeout(() => sbAuth(ev, session), 0); });
}
async function sbAuth(ev, session) {
  if (ev === 'PASSWORD_RECOVERY') { ui.recovering = true; ui.authErr = ''; view = 'recover'; render(); return; }
  if (!session) {
    SB.user = null; SB.profile = null; SB.users = null; SB.rev = {}; colleges = {}; C = null; curId = null; dirty = false;
    sbUnsub(); caps.loaded = true; caps.canManage = false; caps.isOwner = false; ui.recovering = false; ui.authTab = 'in'; ui.edit = false; ui.sel = null; view = 'auth'; render(); return;
  }
  if (SB.user && SB.user.id === session.user.id) { SB.user = session.user; return; }
  SB.user = session.user; ui.err = '';
  try { await sbLoadProfile(); await sbLoadColleges(); sbSubscribe(); }
  catch (e) { ui.err = sbMsg(e); }
  caps.loaded = true; caps.canManage = !!(SB.profile && SB.profile.role === 'super'); caps.isOwner = caps.canManage; caps.canWrite = true;
  if (ui.recovering) { view = 'recover'; render(); return; }
  route();
}
async function sbLoadProfile() {
  const { data, error } = await SB.c.from('profiles').select('*').eq('id', SB.user.id).maybeSingle();
  if (error) throw error;
  if (!data) throw new Error('Your account has no profile yet. The database setup (schema.sql) has not been run.');
  SB.profile = data;
}
async function sbLoadColleges() {
  const { data, error } = await SB.c.from('colleges').select('id,name,meta').order('name');
  if (error) throw error;
  const m = {}; data.forEach(r => { m[r.id] = rowToRec(r); }); colleges = m;
}
async function sbFetch(id) {
  const { data, error } = await SB.c.from('colleges').select('id,name,data,meta,updated_at').eq('id', id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  SB.rev[id] = data.updated_at; colleges[id] = rowToRec(data); return colleges[id];
}
async function sbSave(id, rec) {
  const upd = { name: rec.name, data: JSON.parse(rec.json), meta: metaFields(rec), updated_by: SB.user.id };
  const { data, error } = await SB.c.from('colleges').update(upd).eq('id', id).eq('updated_at', SB.rev[id]).select('updated_at');
  if (error) throw error;
  if (!data || !data.length) { const e = new Error('conflict'); e.code = 'conflict'; throw e; }
  SB.rev[id] = data[0].updated_at;
  colleges[id] = Object.assign({}, colleges[id], { id, name: rec.name, json: rec.json }, metaFields(rec));
}
async function createCollege(c) {
  const rec = Object.assign({ name: c.name, json: pack(c), updatedAt: Date.now() }, metaOf(c));
  if (caps.mode === 'sb') {
    const { data, error } = await SB.c.from('colleges').insert({ name: rec.name, data: JSON.parse(rec.json), meta: metaFields(rec), created_by: SB.user.id, updated_by: SB.user.id }).select('id,updated_at').single();
    if (error) throw error;
    SB.rev[data.id] = data.updated_at; colleges[data.id] = Object.assign({ id: data.id }, rec); return data.id;
  }
  const id = uid(); await persist(id, rec); colleges[id] = Object.assign({ id }, rec); return id;
}
async function reloadCollege() {
  try {
    if (caps.mode === 'sb') { const rec = await sbFetch(curId); if (!rec) { toast('This college is no longer available.'); C = null; curId = null; return go('home'); } C = unpack(rec.json); lastJson = rec.json; dirty = false; setSave('saved'); }
    else { const r = colleges[curId]; if (r) { C = unpack(r.json); lastJson = r.json; } }
  } catch (e) { toast(sbMsg(e)); return; }
  ui.remote = false; render();
}
function sbSubscribe() {
  sbUnsub();
  SB.chan = SB.c.channel('colleges-feed').on('postgres_changes', { event: '*', schema: 'public', table: 'colleges' }, p => { sbOnChange(p); }).subscribe();
}
function sbUnsub() { if (SB.chan && SB.c) { try { SB.c.removeChannel(SB.chan); } catch (e) {} } SB.chan = null; }
async function sbOnChange(p) {
  const id = (p.new && p.new.id) || (p.old && p.old.id); if (!id) return;
  if (p.eventType === 'DELETE') {
    delete colleges[id];
    if (curId === id) { toast('This college was deleted.'); C = null; curId = null; dirty = false; go('home'); }
    else if (view === 'home') render();
    return;
  }
  try {
    const { data } = await SB.c.from('colleges').select('id,name,meta,updated_at').eq('id', id).maybeSingle();
    if (!data) return;
    colleges[id] = Object.assign({}, colleges[id], rowToRec(data));
    const mine = p.new && p.new.updated_by && SB.user && p.new.updated_by === SB.user.id;
    if (curId === id && !mine && data.updated_at !== SB.rev[id] && !ui.remote) { ui.remote = true; render(); }
    else if (view === 'home') render();
  } catch (e) {}
}
async function sbLoadUsers() {
  const [p, m] = await Promise.all([SB.c.from('profiles').select('*').order('email'), SB.c.from('college_members').select('college_id,user_id')]);
  if (p.error) throw p.error; if (m.error) throw m.error;
  SB.users = { rows: p.data, members: m.data };
}
async function usersAct(fn) {
  try { await fn(); await sbLoadUsers(); await sbLoadColleges(); } catch (e) { toast(sbMsg(e)); }
  if (view === 'users') render();
}

/* ---------- Supabase: sign-in screens ---------- */
function brandBar() {
  return `<div class="top" style="justify-content:space-between"><div class="brand"><img class="logo" src="${LOGO}" alt="SNEC" width="40" height="40"><div>SNEC Timetable<small>Saturday to Thursday · 8 periods · Friday off</small></div></div>${themeBtn()}</div>`;
}
function authView() {
  const allow = !cfg || cfg.allowSignup !== false;
  const tab = ui.authTab === 'up' && allow ? 'up' : ui.authTab === 'reset' ? 'reset' : 'in';
  const a = ui.auth || {};
  const notes = (ui.err ? `<div class="note bad" role="alert">${esc(ui.err)}</div>` : '') + (ui.authErr ? `<div class="note bad" role="alert">${esc(ui.authErr)}</div>` : '') + (ui.authMsg ? `<div class="note ok" role="status">${esc(ui.authMsg)}</div>` : '');
  const em = `<label class="f">Email<input id="aEmail" type="email" autocomplete="username" required value="${esc(a.email || '')}"></label>`;
  let h, form, links;
  if (tab === 'in') {
    h = 'Sign in';
    form = `<form data-form="signin" class="stack" style="gap:14px">${em}<label class="f">Password<input id="aPass" type="password" autocomplete="current-password" required></label><button class="btn pri" type="submit">Sign in</button></form>`;
    links = `<button type="button" class="btn sm ghost" data-act="authTab" data-id="reset">Forgot password?</button>${allow ? '<button type="button" class="btn sm" data-act="authTab" data-id="up">Create account</button>' : ''}`;
  } else if (tab === 'up') {
    h = 'Create account';
    form = `<form data-form="signup" class="stack" style="gap:14px"><label class="f">Your name<input id="aName" type="text" autocomplete="name" required value="${esc(a.name || '')}"></label>${em}<label class="f">Password (at least 8 characters)<input id="aPass" type="password" autocomplete="new-password" minlength="8" required></label><button class="btn pri" type="submit">Create account</button></form><p class="hint">After you sign up, the SNEC admin gives you access to your college.</p>`;
    links = '<button type="button" class="btn sm" data-act="authTab" data-id="in">I already have an account</button>';
  } else {
    h = 'Reset password';
    form = `<form data-form="reset" class="stack" style="gap:14px">${em}<button class="btn pri" type="submit">Email me a reset link</button></form>`;
    links = '<button type="button" class="btn sm" data-act="authTab" data-id="in">Back to sign in</button>';
  }
  return `<div class="wrap stack" style="max-width:480px;padding-top:6vh">${brandBar()}<section class="card stack"><h2>${h}</h2>${notes}${form}<div class="between">${links}</div></section></div>`;
}
function recoverView() {
  const notes = ui.authErr ? `<div class="note bad" role="alert">${esc(ui.authErr)}</div>` : '';
  return `<div class="wrap stack" style="max-width:480px;padding-top:6vh">${brandBar()}<section class="card stack"><h2>Choose a new password</h2>${notes}<form data-form="recover" class="stack" style="gap:14px"><label class="f">New password (at least 8 characters)<input id="aPass" type="password" autocomplete="new-password" minlength="8" required></label><label class="f">Repeat it<input id="aPass2" type="password" autocomplete="new-password" minlength="8" required></label><button class="btn pri" type="submit">Save password</button></form></section></div>`;
}
async function onForm(f) {
  const kind = f.dataset.form, g = id => ((f.querySelector('#' + id) || {}).value || '');
  const btn = f.querySelector('button[type=submit]'); if (btn) btn.disabled = true;
  ui.authErr = ''; ui.authMsg = ''; ui.auth = { email: g('aEmail').trim(), name: g('aName').trim() };
  try {
    if (kind === 'signin') { const { error } = await SB.c.auth.signInWithPassword({ email: ui.auth.email, password: g('aPass') }); if (error) throw error; return; }
    if (kind === 'signup') {
      if (g('aPass').length < 8) throw new Error('Password should be at least 8 characters.');
      const { data, error } = await SB.c.auth.signUp({ email: ui.auth.email, password: g('aPass'), options: { data: { full_name: ui.auth.name }, emailRedirectTo: location.origin } });
      if (error) throw error;
      if (!data.session) { ui.authTab = 'in'; ui.authMsg = 'Account created. Open the confirmation link we emailed you, then sign in.'; }
      render(); return;
    }
    if (kind === 'reset') {
      const { error } = await SB.c.auth.resetPasswordForEmail(ui.auth.email, { redirectTo: location.origin });
      if (error) throw error;
      ui.authTab = 'in'; ui.authMsg = 'If that email has an account, a reset link is on its way.'; render(); return;
    }
    if (kind === 'recover') {
      if (g('aPass') !== g('aPass2')) throw new Error('The two passwords do not match.');
      const { error } = await SB.c.auth.updateUser({ password: g('aPass') });
      if (error) throw error;
      ui.recovering = false; toast('Password saved.'); route(); return;
    }
  } catch (e) { ui.authErr = sbMsg(e); render(); }
}

/* ---------- Supabase: admin users panel ---------- */
function usersView() {
  const U = SB.users;
  const head = `<div class="wrap stack">${topbar()}<div class="between"><div class="row" style="align-items:center"><button class="btn sm" data-act="home">All colleges</button><h1>Users</h1></div></div>`;
  if (!U) return head + `<div class="card empty"><p>${ui.usersErr ? esc(ui.usersErr) : 'Loading users…'}</p></div></div>`;
  const cl = Object.values(colleges).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  const rows = U.rows.map(u => {
    const mine = U.members.filter(m => m.user_id === u.id).map(m => m.college_id);
    const free = cl.filter(c => !mine.includes(c.id)), self = SB.user && u.id === SB.user.id;
    const chips = mine.map(cid => `<span class="chip">${esc((colleges[cid] || {}).name || 'College')}<button data-act="rmMember" data-user="${esc(u.id)}" data-college="${esc(cid)}" aria-label="Remove from ${esc((colleges[cid] || {}).name || 'college')}">×</button></span>`).join('');
    const add = free.length ? `<select data-addmember="${esc(u.id)}" aria-label="Add ${esc(u.email)} to a college"><option value="">${mine.length ? 'Add another…' : 'Add to a college…'}</option>${free.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select>` : '';
    return `<tr><td><b>${esc(u.full_name || 'No name')}</b>${self ? ' <span class="pill">you</span>' : ''}<br><span class="hint">${esc(u.email)}</span></td>
      <td><select data-setrole="${esc(u.id)}" ${self ? 'disabled' : ''} aria-label="Role for ${esc(u.email)}"><option value="user" ${u.role === 'user' ? 'selected' : ''}>College admin</option><option value="super" ${u.role === 'super' ? 'selected' : ''}>SNEC central admin</option></select></td>
      <td>${u.role === 'super' ? '<span class="hint">All colleges</span>' : `<div class="chips">${chips}${add}${!mine.length && !free.length ? '<span class="hint">No colleges yet</span>' : ''}</div>`}</td></tr>`;
  }).join('');
  return head + `<section class="card stack"><div><h2>People with an account</h2><p class="hint">Everyone creates their own account on the sign-in page. Give each college admin access to their college here. A college admin can open and edit only the colleges listed next to their name. A central admin can open every college and manage people.</p></div>
    <div class="tw"><table class="tbl"><thead><tr><th>Person</th><th>Role</th><th>Colleges</th></tr></thead><tbody>${rows || '<tr><td colspan="3" class="hint">No accounts yet.</td></tr>'}</tbody></table></div></section></div>`;
}
async function goUsers() {
  if (!(caps.mode === 'sb' && caps.canManage)) return;
  if (view === 'ws') await flush();
  SB.users = null; ui.usersErr = ''; go('users');
  try { await sbLoadUsers(); } catch (e) { ui.usersErr = sbMsg(e); }
  if (view === 'users') render();
}

/* ---------- routing ---------- */
let enterT = 0;
function pulseEnter() {
  const a = $('#app'); if (!a || !a.classList) return;
  a.classList.remove('enter'); void a.offsetWidth; a.classList.add('enter');
  clearTimeout(enterT); enterT = setTimeout(() => a.classList.remove('enter'), 1100);
}
function go(v, s) {
  if (view === 'ws' && v === 'home') flush();
  view = v; if (s) step = s;
  const h = v === 'home' ? 'home' : v === 'users' ? 'users' : 'c-' + curId + '-' + step;
  try { if (location.hash !== '#' + h) history.replaceState(null, '', '#' + h); } catch (e) {}
  render(); pulseEnter(); window.scrollTo(0, 0);
}
function route() {
  if (caps.mode === 'sb' && !SB.user) { view = 'auth'; render(); return; }
  if (caps.mode === 'sb' && location.hash === '#users' && caps.canManage) { goUsers(); return; }
  const m = /^#c-([A-Za-z0-9-]+)-([a-z]+)$/.exec(location.hash || '');
  if (m && colleges[m[1]]) { open(m[1], m[2]); return; }
  view = 'home'; render(); pulseEnter();
}
async function open(id, s) {
  if (caps.mode === 'sb') {
    try { if (!(await sbFetch(id))) { toast('That college was not found, or you do not have access to it.'); view = 'home'; return render(); } }
    catch (e) { toast(sbMsg(e)); return; }
  }
  const r = colleges[id]; if (!r) return;
  try { C = unpack(r.json); } catch (e) { toast('This college could not be opened.'); return; }
  curId = id; lastJson = r.json; ui.remote = false; ui.gen = null;
  if (s === 'subjects') s = 'classes';
  step = STEPS.some(x => x[0] === s) ? s : 'periods';
  ui.cls = C.classes[0] ? C.classes[0].id : ''; ui.tch = C.teachers[0] ? C.teachers[0].id : '';
  go('ws', step);
}

/* ---------- views ---------- */
function topbar(extra) {
  let badge, cls = 'warn';
  if (caps.mode === 'sb') { badge = caps.canManage ? 'SNEC central admin' : 'College admin'; cls = 'ok'; }
  else if (caps.mode === 'db') { badge = caps.isOwner ? 'SNEC central admin' : caps.canEdit ? 'Admin' : caps.canWrite ? 'College admin' : 'View only'; cls = 'ok'; }
  else badge = 'Saved in this browser only';
  const acct = caps.mode === 'sb' && SB.user ? `<span class="pill" style="max-width:200px;overflow:hidden;text-overflow:ellipsis" title="${esc(SB.user.email)}">${esc((SB.profile && SB.profile.full_name) || SB.user.email)}</span>${caps.canManage ? '<button class="btn sm" data-act="users">Users</button>' : ''}<button class="btn sm" data-act="signout">Sign out</button>` : '';
  return `<div class="top"><div class="brand"><img class="logo" src="${LOGO}" alt="SNEC" width="40" height="40"><div>SNEC Timetable<small>Saturday to Thursday · 8 periods · Friday off</small></div></div><div class="sp"></div>${extra || ''}${acct}<span class="pill ${cls}">${esc(badge)}</span>${themeBtn()}</div>`;
}
function homeView() {
  const list = Object.values(colleges).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  let body;
  if (!caps.loaded) body = `<div class="card empty"><p>Loading colleges…</p>${ui.slow ? '<p>Still connecting. Colleges will appear when the connection is back.</p>' : ''}</div>`;
  else if (!list.length) body = `<div class="card empty"><h2>No colleges yet</h2><p>${caps.canManage ? 'Add the first college, then set its day structure, classes with their subjects, and staffs. The timetable is generated from those.' : (caps.mode === 'sb' ? 'You are signed in, but no college has been given to you yet. Ask the SNEC admin to add your email to your college.' : 'No college has been set up yet. Ask the SNEC admin to add one.')}</p>${caps.canManage ? `<p style="margin-top:14px"><button class="btn" data-act="sample">Try a sample college</button></p>` : ''}</div>`;
  else body = `<div class="grid3">${list.map(c => `
    <button class="card cc" data-act="open" data-id="${esc(c.id)}">
      <div class="between" style="flex-wrap:nowrap"><span class="av" style="--h:${195 + hueOf(c.name) % 40}" aria-hidden="true">${esc(initials(c.name))}</span></div>
      <h2>${esc(c.name)}</h2>
      <div class="chips"><span class="pill">${c.classes || 0} classes</span><span class="pill">${c.teachers || 0} staffs</span></div>
      <span class="pill ${!c.gen ? '' : c.stale ? 'warn' : 'ok'}">${!c.gen ? 'No timetable yet' : c.stale ? 'Timetable needs regenerating' : 'Timetable ready · ' + new Date(c.gen).toLocaleDateString()}</span>
    </button>`).join('')}</div>`;
  const add = caps.canManage ? `<div class="card"><div class="row"><label class="f">New college name<input type="text" id="newName" placeholder="College name" style="min-width:260px"></label><button class="btn pri" data-act="addCollege">Add college</button></div></div>` : '';
  const err = ui.err ? `<div class="note bad">Colleges could not be loaded (${esc(ui.err)}). Reload the page to try again.</div>` : '';
  return `<div class="wrap stack">${topbar()}<div class="between"><h1>Colleges</h1></div>${err}${add}${body}</div>`;
}

function stepOk() {
  const v = E.validate(C);
  const timesOk = !v.warnings.some(w => /Period \d|lunch/i.test(w));
  return {
    periods: timesOk,
    classes: C.classes.length > 0 && C.classes.every(c => c.subjects.length && sumPeriods(c) === N),
    teachers: C.teachers.length > 0,
    assign: C.classes.length > 0 && missingCount() === 0,
    generate: !!C.timetable && !stale(),
    print: !!C.timetable && !stale(),
    v
  };
}
function wsView() {
  const ok = stepOk(), ro = !caps.canWrite;
  const nav = STEPS.map(([k, l]) => `<button data-act="step" data-id="${k}" aria-current="${step === k}"><span class="dot ${ok[k] ? 'on' : ''}"></span>${l}</button>`).join('');
  let main = '';
  if (step === 'periods') main = periodsView();
  else if (step === 'classes') main = classesView();
  else if (step === 'teachers') main = teachersView();
  else if (step === 'assign') main = assignView();
  else if (step === 'generate') main = generateView(ok.v);
  else main = printView();
  const body = step === 'print' ? main : `<fieldset class="fs" ${ro ? 'disabled' : ''}>${main}</fieldset>`;
  const remote = ui.remote ? `<div class="note warn between"><span>Someone else saved changes to this college.</span><button class="btn sm" data-act="reload">Load their version</button></div>` : '';
  const delBtn = caps.mode === 'sb' && caps.canManage ? `<button class="btn sm danger ${ui.confirm === 'dcol' ? 'armed' : ''}" data-act="delCollege">${ui.confirm === 'dcol' ? 'Confirm delete college' : 'Delete college'}</button>` : '';
  const roNote = ro ? `<div class="note info">You can view and download this college but not change it.</div>` : '';
  return `<div class="wrap stack">${topbar()}
    <div class="between"><div class="row" style="align-items:center"><button class="btn sm" data-act="home">All colleges</button>
      <input type="text" class="name" data-path="name" data-hook="cname" value="${esc(C.name)}" aria-label="College name" ${ro ? 'disabled' : ''}>
      <input type="text" class="year" data-path="year" value="${esc(C.year || '')}" placeholder="Academic year, e.g. 2026-27" aria-label="Academic year" ${ro ? 'disabled' : ''}></div><div class="row" style="align-items:center">${delBtn}<span id="savestate" class="pill ok">Saved</span></div></div>
    ${remote}${roNote}
    <div class="ws"><nav class="nav" aria-label="Steps">${nav}</nav><div class="stack" style="min-width:0">${body}</div></div></div>`;
}

function periodsView() {
  const p = C.periods, L = E.lunchAfter(C);
  const strip = []; for (let i = 0; i < P; i++) {
    const t = p.times[i] || { s: '', e: '' };
    strip.push(`<div class="pc"><b>Period ${i + 1}</b><span>${esc(t.s)}–${esc(t.e)}</span></div>`);
    const b = p.breaks.find(x => +x.after === i + 1);
    if (b) strip.push(`<div class="bk ${b.lunch ? 'lunch' : ''}"><b>${esc(b.label || 'Break')}</b>${+b.min || 0} min</div>`);
  }
  return `<section class="card stack"><div><h2>Day structure</h2><p class="hint">Classes run Saturday to Thursday. Friday is off. Each day has 8 periods, so every class has 48 periods a week. Set when periods start and where the breaks fall.</p></div>
  <div class="row"><label class="f">First period starts<input type="time" data-path="periods.start" data-hook="times" value="${esc(p.start)}"></label>
  <label class="f">Period length (minutes)<input type="number" min="20" max="120" data-path="periods.len" data-hook="times" value="${p.len}"></label></div>
  <div><h3>Breaks</h3><div class="tw"><table class="tbl"><thead><tr><th>After period</th><th>Break</th><th class="n">Minutes</th><th></th></tr></thead><tbody>
  ${p.breaks.map((b, i) => `<tr><td><select data-path="periods.breaks.${i}.after" data-hook="times" data-t="num">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${+b.after === n ? 'selected' : ''}>${n}</option>`).join('')}</select></td>
   <td><select data-bt="${i}" aria-label="Break type">${BTYPES.map(x => `<option value="${x}" ${b.type === x ? 'selected' : ''} ${x !== b.type && p.breaks.some(y => y.type === x) ? 'disabled' : ''}>${x}</option>`).join('')}</select></td>
   <td class="n"><input type="number" min="0" max="120" data-path="periods.breaks.${i}.min" data-hook="times" value="${+b.min || 0}"></td>
   <td class="n"><button class="btn sm danger" data-act="delBreak" data-i="${i}">Remove</button></td></tr>`).join('') || '<tr><td colspan="4" class="hint">No breaks yet.</td></tr>'}
  </tbody></table></div><div style="margin-top:8px"><button class="btn sm" data-act="addBreak" ${p.breaks.length >= BTYPES.length ? 'disabled' : ''}>Add break</button> <span class="hint">Breakfast, Lunch Break and Interval. Each can be used once.</span></div>
  ${L ? '' : '<div class="note warn" style="margin-top:10px">Add a Lunch Break. The after-lunch rule for staffs depends on it.</div>'}</div>
  <div><h3>Period times</h3><p class="hint" style="margin-bottom:8px">Filled from the settings above. Change a time here if one period differs.</p>
  <div class="tw"><table class="tbl" style="width:auto"><thead><tr><th>Period</th><th>Starts</th><th>Ends</th></tr></thead><tbody>
  ${p.times.map((t, i) => `<tr><td>${i + 1}</td><td><input type="time" data-path="periods.times.${i}.s" value="${esc(t.s)}"></td><td><input type="time" data-path="periods.times.${i}.e" value="${esc(t.e)}"></td></tr>`).join('')}
  </tbody></table></div></div>
  <div><h3>A day</h3><div class="strip" style="margin-top:8px">${strip.join('')}</div></div></section>`;
}

function meterHTML(st) {
  const s = sumPeriods(st), pct = Math.min(100, s / N * 100), cls = s === N ? '' : s > N ? 'bad' : 'warn';
  const msg = s === N ? 'Complete' : s > N ? `${s - N} too many` : `${N - s} still to add`;
  return `<div class="bar"><span class="${cls}" style="width:${pct}%"></span></div><b class="mono">${s} / ${N}</b><span class="pill ${s === N ? 'ok' : s > N ? 'bad' : 'warn'}">${msg}</span>`;
}
function classesView() {
  const head = `<section class="card"><div class="between"><div><h2>Classes & subjects</h2><p class="hint">Add each class this college runs and give it its own subjects. Every class needs ${N} periods a week, so the subjects must add up to ${N}. The stream is an optional label such as BCom.</p></div><button class="btn pri" data-act="addClass">Add class</button></div></section>`;
  if (!C.classes.length) return head + `<section class="card empty"><h2>No classes yet</h2><p>Add the first class, then list its subjects and how many periods each gets in a week. Copy the list to the next class if they share subjects.</p></section>`;
  return head + C.classes.map((cl, i) => {
    const donors = C.classes.filter(x => x.id !== cl.id && x.subjects.length);
    return `<section class="card stack"><div class="between"><div class="row" style="align-items:center">
      <input type="text" class="name" data-path="classes.${i}.name" placeholder="Class name, for example BCom 1" value="${esc(cl.name)}" aria-label="Class name">
      <input type="text" data-path="classes.${i}.stream" placeholder="Stream (optional)" value="${esc(cl.stream)}" aria-label="Stream" style="width:180px"></div>
      <button class="btn sm danger ${ui.confirm === 'dc' + i ? 'armed' : ''}" data-act="delClass" data-i="${i}">${ui.confirm === 'dc' + i ? 'Confirm delete' : 'Delete class'}</button></div>
      <div class="meter" data-meter="${i}">${meterHTML(cl)}</div>
      <div class="tw"><table class="tbl"><thead><tr><th>Subject</th><th>Code</th><th class="n">Periods a week</th><th>Days & periods</th><th></th></tr></thead><tbody>
      ${cl.subjects.map((s, j) => `<tr><td><input type="text" data-path="classes.${i}.subjects.${j}.name" data-hook="sname" value="${esc(s.name)}" placeholder="Subject name" style="min-width:200px"></td>
       <td><input type="text" class="code" maxlength="6" data-path="classes.${i}.subjects.${j}.code" data-hook="scode" value="${esc(s.code)}"></td>
       <td class="n"><input type="number" min="0" max="48" data-path="classes.${i}.subjects.${j}.periods" data-hook="speriods" data-si="${i}" value="${+s.periods || 0}"></td>
       <td><button class="btn sm ${s.allow && s.allow.length ? 'pri' : ''}" data-act="whenToggle" data-id="${esc(s.id)}" aria-expanded="${ui.openS === s.id}">${esc(whenText(s.allow))}</button></td>
       <td class="n"><button class="btn sm ghost" data-act="delSubject" data-i="${i}" data-j="${j}">Remove</button></td></tr>
       ${ui.openS === s.id ? `<tr><td colspan="5" style="background:var(--off)"><div class="between"><h3>When can ${esc(s.name || 'this subject')} be taught in ${esc(cl.name || 'this class')}?</h3><button class="btn sm ghost" data-act="whenClear" data-i="${i}" data-j="${j}">Any time</button></div><div class="tw">${whenGrid(i, j)}</div></td></tr>` : ''}`).join('') || '<tr><td colspan="5" class="hint">No subjects yet.</td></tr>'}
      </tbody></table></div>
      <div class="row" style="align-items:center"><button class="btn sm" data-act="addSubject" data-i="${i}">Add subject</button>
      ${!cl.subjects.length && donors.length ? `<select data-copyfrom="${esc(cl.id)}" aria-label="Copy subjects from another class"><option value="">Copy subjects from…</option>${donors.map(x => `<option value="${esc(x.id)}">${esc(x.name || 'Unnamed class')}</option>`).join('')}</select>` : ''}</div></section>`;
  }).join('');
}

function whenText(a) {
  if (!a || !a.length) return 'Any time';
  const set = new Set(a), full = [], part = [];
  E.DAYS.forEach((dn, di) => { const c = Array.from({ length: P }, (_, p) => di * P + p).filter(x => set.has(x)).length; if (c === P) full.push(dn); else if (c) part.push(dn + ' ' + c); });
  if (!full.length) return a.length + ' period' + (a.length > 1 ? 's' : '') + ' chosen';
  return full.join(', ') + ' all day' + (part.length ? ' + ' + part.join(', ') : '');
}
function whenGrid(ci, si) {
  const sb = C.classes[ci].subjects[si], on = new Set(sb.allow || []), n = on.size, need = +sb.periods || 0;
  const msg = !n ? 'Nothing chosen, so it can be taught at any time.' : n < need ? `${n} slot${n > 1 ? 's' : ''} chosen but ${need} periods are needed. Choose more.` : n === need ? `Exactly ${need} slots chosen, so every one will be used.` : `${n} slots chosen for ${need} periods. The system picks ${need} of them.`;
  return `<table class="lg when"><thead><tr><th></th>${E.DAYS.map((d, di) => `<th><button data-act="whenDay" data-i="${ci}" data-j="${si}" data-d="${di}" title="Choose the whole day">${d}</button></th>`).join('')}</tr></thead><tbody>
  ${Array.from({ length: P }, (_, p) => `<tr><th><button data-act="whenPeriod" data-i="${ci}" data-j="${si}" data-p="${p}" title="Choose this period on every day">P${p + 1}</button></th>${E.DAYS.map((_, d) => `<td><button class="${on.has(d * P + p) ? 'on' : ''}" data-act="whenCell" data-i="${ci}" data-j="${si}" data-s="${d * P + p}" aria-pressed="${on.has(d * P + p)}" aria-label="${E.DAY_FULL[d]} period ${p + 1}"></button></td>`).join('')}</tr>`).join('')}
  </tbody></table><p class="hint" style="margin-top:6px"><b>Filled squares are allowed.</b> Click a day name for the whole day, or P1 to P8 for that period on every day. ${esc(msg)}</p>`;
}
function leaveGrid(ti) {
  const t = C.teachers[ti], off = new Set(t.off || []);
  return `<table class="lg"><thead><tr><th></th>${E.DAYS.map((d, di) => `<th><button data-act="leaveDay" data-i="${ti}" data-d="${di}" title="Toggle the whole day">${d}</button></th>`).join('')}</tr></thead><tbody>
  ${Array.from({ length: P }, (_, p) => `<tr><th>P${p + 1}</th>${E.DAYS.map((_, d) => `<td><button class="${off.has(d * P + p) ? 'on' : ''}" data-act="leaveCell" data-i="${ti}" data-s="${d * P + p}" aria-pressed="${off.has(d * P + p)}" aria-label="${E.DAY_FULL[d]} period ${p + 1}"></button></td>`).join('')}</tr>`).join('')}
  </tbody></table><p class="hint" style="margin-top:6px">Shaded slots are leave: this usthad will not be given a class then.</p>`;
}
function teachersView() {
  return `<section class="card stack"><div><h2>Staffs & leaves</h2><p class="hint">Periods a week is how many periods this usthad should take. The system aims for these numbers when it splits the classes between staffs, so a principal can take fewer than others. Use Leaves to block days or periods.</p></div>
  ${C.teachers.length ? `<div class="tw"><table class="tbl"><thead><tr><th>Name</th><th>Code</th><th>Role</th><th class="n">Periods a week</th><th>Leaves</th><th></th></tr></thead><tbody>
  ${C.teachers.map((t, i) => `<tr><td><input type="text" data-path="teachers.${i}.name" data-hook="tname" value="${esc(t.name)}" placeholder="Usthad name" style="min-width:190px"></td>
   <td><input type="text" class="code" maxlength="4" data-path="teachers.${i}.code" data-hook="tcode" value="${esc(t.code)}"></td>
   <td><select data-path="teachers.${i}.role" data-hook="role">${ROLES.map(r => `<option ${r[0] === t.role ? 'selected' : ''}>${r[0]}</option>`).join('')}</select></td>
   <td class="n"><input type="number" min="0" max="48" data-path="teachers.${i}.periods" value="${t.periods}"></td>
   <td><button class="btn sm" data-act="toggleLeaves" data-i="${i}" aria-expanded="${ui.openT === t.id}">${(t.off || []).length ? (t.off.length + ' slots') : 'None'}</button></td>
   <td class="n"><button class="btn sm danger ${ui.confirm === 'dt' + i ? 'armed' : ''}" data-act="delTeacher" data-i="${i}">${ui.confirm === 'dt' + i ? 'Confirm delete' : 'Delete'}</button></td></tr>
   ${ui.openT === t.id ? `<tr><td colspan="6" style="background:var(--off)"><div class="between"><h3>Leaves for ${esc(t.name || 'this usthad')}</h3><button class="btn sm ghost" data-act="clearLeaves" data-i="${i}">Clear all</button></div><div class="tw" style="margin-top:6px">${leaveGrid(i)}</div></td></tr>` : ''}`).join('')}
  </tbody></table></div>` : '<p class="hint">No staffs yet.</p>'}
  <div><button class="btn pri" data-act="addTeacher">Add usthad</button></div></section>`;
}

function assignView() {
  if (!C.classes.length || !C.teachers.length) return `<section class="card empty"><h2>Not ready yet</h2><p>Add classes with subjects and staffs first, then choose who teaches each subject.</p></section>`;
  const miss = missingCount();
  return `<section class="card"><h2>Assign staffs</h2><p class="hint">Pick who teaches each subject in each class. If you pick more than one usthad for a subject, the system gives it to whichever brings the totals closest to what each usthad asked for. ${miss ? `<b>${miss}</b> subject${miss > 1 ? 's' : ''} still need a usthad.` : 'Every subject has a usthad.'}</p></section>
  ${C.classes.map(cl => {
    const subs = cl.subjects.filter(s => +s.periods);
    const others = C.classes.filter(x => x.id !== cl.id && x.subjects.some(s => subs.some(q => sameSub(q, s))));
    return `<section class="card stack"><div class="between"><h3>${esc(cl.name)}${cl.stream ? ` <span class="hint">· ${esc(cl.stream)}</span>` : ''}</h3>
    ${others.length ? `<button class="btn sm" data-act="copyAssign" data-id="${esc(cl.id)}">Copy these staffs to ${others.length} other class${others.length > 1 ? 'es' : ''} with the same subjects</button>` : ''}</div>
    ${subs.length ? `<div class="tw"><table class="tbl"><thead><tr><th>Subject</th><th class="n">Periods</th><th>Staffs</th></tr></thead><tbody>
    ${subs.map(s => {
      const key = E.aKey(cl.id, s.id), cur = (C.assign[key] || []).filter(id => teacherOf(id));
      return `<tr><td>${esc(s.name || 'Unnamed subject')}</td><td class="n">${+s.periods}</td><td><div class="chips">
      ${cur.map(id => `<span class="chip">${esc(teacherOf(id).name)}<button data-act="delAssign" data-k="${esc(key)}" data-id="${esc(id)}" aria-label="Remove ${esc(teacherOf(id).name)}">×</button></span>`).join('')}
      <select data-assign="${esc(key)}" aria-label="Add usthad for ${esc(s.name)}"><option value="">${cur.length ? 'Add another…' : 'Choose usthad…'}</option>${C.teachers.filter(t => !cur.includes(t.id)).map(t => `<option value="${esc(t.id)}">${esc(t.name)} (${esc(roleShort(t.role))})</option>`).join('')}</select>
      ${cur.length ? '' : '<span class="pill warn">Needs a usthad</span>'}</div></td></tr>`;
    }).join('')}
    </tbody></table></div>` : '<p class="hint">This class has no subjects yet. Add them in Classes & subjects.</p>'}</section>`;
  }).join('')}`;
}

function generateView(v) {
  const g = ui.gen;
  const errs = v.errors.map(e => `<li>${esc(e)}</li>`).join(''), warns = v.warnings.map(e => `<li>${esc(e)}</li>`).join('');
  const checks = `${v.errors.length ? `<div class="note bad"><b>Fix these before generating</b><ul class="list">${errs}</ul></div>` : '<div class="note ok">All checks passed. Every class has 48 periods and every subject has a usthad.</div>'}
    ${v.warnings.length ? `<div class="note warn"><b>Worth a look</b><ul class="list">${warns}</ul></div>` : ''}`;
  const T = C.timetable;
  let result = '';
  if (T) {
    const a = E.analyse(C, T.grid);
    const issues = a.issues.slice(0, 40).map(i => `<li class="${i.sev === 'error' ? '' : ''}"><span class="pill ${i.sev === 'error' ? 'bad' : 'warn'}">${i.sev === 'error' ? 'Conflict' : 'Soft'}</span> ${esc(i.text)}</li>`).join('');
    result = `<section class="card stack"><div class="between"><div><h2>Last timetable</h2><p class="hint">Made ${esc(new Date(T.at).toLocaleString())}</p></div>
      <span class="pill ${a.errors ? 'bad' : a.issues.length ? 'warn' : 'ok'}">${a.errors ? a.errors + ' clash' + (a.errors > 1 ? 'es' : '') : a.issues.length ? a.issues.length + ' soft issue' + (a.issues.length > 1 ? 's' : '') : 'No conflicts'}</span></div>
      ${stale() ? '<div class="note warn">Settings changed after this timetable was made. Generate again to include the changes.</div>' : ''}
      ${a.issues.length ? `<ul class="list" style="list-style:none;padding:0">${issues}</ul>${a.issues.length > 40 ? `<p class="hint">and ${a.issues.length - 40} more.</p>` : ''}` : ''}
      <div><button class="btn pri" data-act="step" data-id="print">View and print</button></div></section>`;
  }
  let loads = '';
  if (v.dist) {
    const wk = T && !stale() ? E.analyse(C, T.grid).week : null;
    loads = `<section class="card stack"><div><h2>Usthad loads</h2><p class="hint">${wk ? 'Periods each usthad has in the generated timetable.' : 'Planned split of the weekly periods before generating.'} Asked is the periods a week you set for each usthad.</p></div>
    <div class="tw"><table class="tbl"><thead><tr><th>Usthad</th><th>Role</th><th class="n">Periods</th><th class="n">Asked</th><th class="n">Per day</th><th>Share</th></tr></thead><tbody>
    ${v.dist.loads.map(l => { const t = teacherOf(l.id), n = wk ? (wk[l.id] || 0) : l.load; const mx = Math.max(1, ...v.dist.loads.map(x => x.load));
      return `<tr><td>${esc(t.name)}</td><td>${esc(roleShort(t.role))}</td><td class="n mono">${n}</td><td class="n mono">${l.target ? l.target.toFixed(1) : '–'}</td><td class="n mono">${n ? (n / Math.max(1, l.days)).toFixed(1) : '–'}</td><td><div class="bar"><span style="width:${Math.min(100, n / mx * 100)}%"></span></div></td></tr>`; }).join('')}
    </tbody></table></div></section>`;
  }
  const prog = g && g.running ? `<div class="meter"><div class="bar" style="width:260px"><span id="genbar" style="width:${g.pct}%"></span></div><span class="mono" id="genpct">${g.pct}%</span></div>` : '';
  return `<section class="card stack"><div><h2>Generate timetable</h2><p class="hint">The system places every period so no usthad is in two places, leaves are respected, each usthad who teaches on a day has a period after lunch, and loads stay close to each usthad's share.</p></div>
  ${checks}<div class="row" style="align-items:center"><button class="btn pri" data-act="generate" ${v.errors.length || (g && g.running) ? 'disabled' : ''}>${T ? 'Generate again' : 'Generate timetable'}</button>${prog}</div></section>${result}${loads}`;
}

/* ---------- print view ---------- */
const dayHtml = (d, two) => { const m = C.dayLang || 'en', en = esc(E.DAY_FULL[d]), ar = `<span class="ar">${esc(DAY_AR[d])}</span>`; return m === 'ar' ? ar : m === 'both' ? en + (two ? '<br>' : ' ') + ar : en; };
function spread(keys) {
  const n = keys.length || 1, gcd = (a, b) => b ? gcd(b, a % b) : a; let k = Math.max(1, Math.round(n * 0.618)); while (gcd(k, n) !== 1) k++;
  const m = {}; keys.forEach((key, i) => { const pos = (i * k) % n; m[key] = { h: Math.round(pos * 360 / n + 12) % 360, alt: n > 10 && pos % 2 === 1 }; }); return m;
}
let hueMemo = { key: '', m: {} }, staffMemo = { key: '', m: {} };
function hueTable() {
  const names = [...new Set(C.classes.flatMap(c => (c.subjects || []).map(x => String(x.name || '').trim().toLowerCase())))].sort(), key = names.join('\u0001');
  if (hueMemo.key !== key) hueMemo = { key, m: spread(names) }; return hueMemo.m;
}
function staffTable() {
  const ts = C.teachers.slice().sort((a, b) => String(a.code).localeCompare(String(b.code)) || String(a.name).localeCompare(String(b.name))), key = ts.map(t => t.id).join('\u0001');
  if (staffMemo.key !== key) staffMemo = { key, m: spread(ts.map(t => t.id)) }; return staffMemo.m;
}
const subjInfo = id => { const x = subjOf(id), nm = String((x && x.name) || id).trim().toLowerCase(); return hueTable()[nm] || { h: hueOf(nm), alt: false }; };
const staffInfo = id => staffTable()[id] || { h: hueOf(String(id)), alt: false };
const subjHue = id => subjInfo(id).h;
const hueStyle = (h, alt) => `--h:${h}${alt ? ';--dl:var(--alt-dl)' : ''}`;
function hsl2rgb(h, sa, l) { const a = sa * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)]; }
const subjFill = id => { const i = subjInfo(id); return hsl2rgb(i.h, 0.68, i.alt ? 0.76 : 0.86); };
const staffFill = id => { const i = staffInfo(id); return hsl2rgb(i.h, 0.68, i.alt ? 0.76 : 0.86); };
const ttTitle = () => (C.name || 'College') + ' timetable' + (C.year ? ' for ' + C.year : '');
const slotCell = (cid, s) => { const g = C.timetable && C.timetable.grid[cid]; return (g && g[s]) || null; };
function teacherSched(tid) {
  const m = {}; if (!C.timetable) return m;
  for (const cl of C.classes) { const g = C.timetable.grid[cl.id]; if (g) g.forEach((c, s) => { if (c && c.t === tid) m[s] = { cid: cl.id, s: c.s }; }); }
  return m;
}
function masterTable(ed) {
  const br = C.periods.breaks.slice().sort((a, b) => a.after - b.after), t = C.periods.times, nC = C.classes.length, cols = 2 + P + br.length;
  let h = `<table class="mt"><thead><tr><th class="ttl" colspan="${cols}">${esc(ttTitle())}</th></tr><tr><th></th><th></th>`;
  for (let p = 0; p < P; p++) {
    h += `<th>${p + 1}<small>${esc((t[p] || {}).s || '')}</small></th>`;
    if (br.find(b => +b.after === p + 1)) h += '<th class="bkh"></th>';
  }
  h += '</tr></thead><tbody>';
  for (let d = 0; d < D; d++) C.classes.forEach((cl, ci) => {
    h += `<tr class="${ci === 0 ? 'ds' : ''}">`;
    if (ci === 0) h += `<td class="dayc" rowspan="${nC}">${dayHtml(d, true)}</td>`;
    h += `<td class="clc">${esc(cl.name)}</td>`;
    for (let p = 0; p < P; p++) {
      const s = d * P + p, c = slotCell(cl.id, s), on = ed && ui.sel && ui.sel.cid === cl.id && ui.sel.s === s, si = c ? staffInfo(c.t) : null;
      h += `<td class="${ed ? 'ed' : ''}${on ? ' sel' : ''}"${ed ? ` data-act="cell" data-cid="${esc(cl.id)}" data-s="${s}" tabindex="0" role="button" aria-label="Edit ${esc(cl.name)} ${esc(E.DAY_FULL[d])} period ${p + 1}"` : ''}${c ? ` style="${hueStyle(si.h, si.alt)}"` : ''}>${c ? `<b>${esc(sCode(c.s))}</b><i>${esc(tCode(c.t))}</i>` : ''}</td>`;
      const b = br.find(x => +x.after === p + 1);
      if (b && d === 0 && ci === 0) h += `<td class="bkc" rowspan="${D * nC}"><span>${esc(b.label || 'Break')}</span></td>`;
    }
    h += '</tr>';
  });
  return h + '</tbody></table>';
}
function sheetTable(cellFn, cid) {
  const br = C.periods.breaks.slice().sort((a, b) => a.after - b.after), t = C.periods.times;
  let h = '<table class="st"><thead><tr><th style="width:92px">Day</th>';
  for (let p = 0; p < P; p++) {
    h += `<th>Period ${p + 1}<small>${esc((t[p] || {}).s || '')}–${esc((t[p] || {}).e || '')}</small></th>`;
    const b = br.find(x => +x.after === p + 1); if (b) h += `<th class="bk" style="width:30px"></th>`;
  }
  h += '</tr></thead><tbody>';
  for (let d = 0; d < D; d++) {
    h += `<tr><td class="dy">${dayHtml(d, true)}</td>`;
    for (let p = 0; p < P; p++) {
      const c = cellFn(d * P + p), sl = d * P + p, on = cid && ui.sel && ui.sel.cid === cid && ui.sel.s === sl;
      h += `<td class="${c && c.off ? 'off' : ''}${cid ? ' ed' : ''}${on ? ' sel' : ''}"${cid ? ` data-act="cell" data-cid="${esc(cid)}" data-s="${sl}" tabindex="0" role="button"` : ''}${c && c.h != null ? ` style="${hueStyle(c.h, c.alt)}"` : ''}>${c ? (c.off ? 'Leave' : `<b>${esc(c.a)}</b><span>${esc(c.b)}</span>`) : ''}</td>`;
      const b = br.find(x => +x.after === p + 1);
      if (b) h += d === 0 ? `<td class="bk" rowspan="${D}">${esc(b.label || 'Break')}</td>` : '';
    }
    h += '</tr>';
  }
  return h + '</tbody></table>';
}
const classCell = cid => s => { const c = slotCell(cid, s); return c ? { a: (subjOf(c.s) || {}).name || '?', b: tCode(c.t), h: staffInfo(c.t).h, alt: staffInfo(c.t).alt, sid: c.s } : null; };
const teacherCell = tid => { const sch = teacherSched(tid), t = teacherOf(tid), off = new Set(t.off || []);
  return s => { const x = sch[s]; if (x) return { a: (C.classes.find(c => c.id === x.cid) || {}).name || '?', b: (subjOf(x.s) || {}).name || '', h: subjHue(x.s), alt: subjInfo(x.s).alt, sid: x.s }; return off.has(s) ? { off: true } : null; }; };
const classTeachers = cid => { const g = (C.timetable && C.timetable.grid[cid]) || [], ids = [...new Set(g.filter(Boolean).map(c => c.t))]; return ids.map(teacherOf).filter(Boolean).sort((a, b) => String(a.code).localeCompare(String(b.code))); };
const edOn = () => ui.edit && caps.canWrite && !stale();
function slotBusy(tid, s, exceptCid) {
  const t = teacherOf(tid); if (!t) return '';
  if ((t.off || []).includes(s)) return 'on leave';
  for (const cl of C.classes) { if (cl.id === exceptCid) continue; const g = C.timetable.grid[cl.id], c = g && g[s]; if (c && c.t === tid) return 'teaching ' + cl.name; }
  return '';
}
function editorPanel() {
  const sel = ui.sel, cl = sel && C.classes.find(c => c.id === sel.cid);
  const a = E.analyse(C, C.timetable.grid);
  const list = a.issues.length ? `<details ${a.errors ? 'open' : ''}><summary>${a.errors ? a.errors + ' clash' + (a.errors > 1 ? 'es' : '') + ', ' : ''}${a.issues.length - a.errors} warning${a.issues.length - a.errors === 1 ? '' : 's'}</summary><ul class="hint" style="margin:6px 0 0 18px">${a.issues.slice(0, 40).map(i => `<li>${i.sev === 'error' ? '<b>Clash:</b> ' : ''}${esc(i.text)}</li>`).join('')}</ul></details>` : '<div class="note ok">No clashes or warnings.</div>';
  let body = '<p class="hint">Click a period to change it. Edits save automatically and go into every PDF.</p>';
  if (cl) {
    const g = C.timetable.grid[cl.id] || (C.timetable.grid[cl.id] = Array(N).fill(null));
    const cur = g[sel.s], d = (sel.s / P) | 0, p = sel.s % P;
    const subs = (cl.subjects || []).filter(x => +x.periods > 0 || (cur && cur.s === x.id));
    if (ui.edSub === '' && cur) ui.edSub = cur.s;
    if (ui.edSub === '' && !cur) ui.edSub = '-';
    const subId = ui.edSub === '-' ? '' : ui.edSub;
    const cnt = x => g.filter(c => c && c.s === x.id).length;
    const asg = subId ? (C.assign[E.aKey(cl.id, subId)] || []) : [];
    if (subId && !ui.edT) ui.edT = (cur && cur.s === subId ? cur.t : asg[0]) || '';
    const tOpt = t => { const b = slotBusy(t.id, sel.s, cl.id); return `<option value="${esc(t.id)}" ${ui.edT === t.id ? 'selected' : ''}>${esc(t.name)}${b ? ' — ' + b : ''}</option>`; };
    const rest = C.teachers.filter(t => !asg.includes(t.id));
    const tSel = subId ? `<label class="f">Usthad<select data-ui="edT">${asg.length ? `<optgroup label="Assigned to this subject">${asg.map(id => teacherOf(id)).filter(Boolean).map(tOpt).join('')}</optgroup>` : ''}<optgroup label="${asg.length ? 'Other staffs' : 'Staffs'}">${rest.map(tOpt).join('')}</optgroup></select></label>` : '';
    const busy = subId && ui.edT ? slotBusy(ui.edT, sel.s, cl.id) : '';
    body = `<div class="between"><b>${esc(cl.name)} · ${esc(E.DAY_FULL[d])} · period ${p + 1}${(C.periods.times[p] || {}).s ? ' · ' + esc(C.periods.times[p].s) : ''}</b><button class="btn sm ghost" data-act="cellClose">Close</button></div>
      <div class="row" style="align-items:flex-end;flex-wrap:wrap;gap:12px">
      <label class="f">Subject<select data-ui="edSubSel"><option value="-" ${ui.edSub === '-' ? 'selected' : ''}>(empty period)</option>${subs.map(x => `<option value="${esc(x.id)}" ${ui.edSub === x.id ? 'selected' : ''}>${esc(x.name)} · ${cnt(x)} of ${x.periods}</option>`).join('')}</select></label>${tSel}
      <button class="btn pri" data-act="cellApply">Apply</button>
      <button class="btn ${ui.swap ? 'pri' : ''}" data-act="cellSwap">${ui.swap ? 'Now click the other period…' : 'Swap with another period'}</button></div>
      ${busy ? `<div class="note warn">${esc((teacherOf(ui.edT) || {}).name)} is ${esc(busy)} at this time. You can still apply it, and it will show as a clash below.</div>` : ''}`;
  }
  return `<div class="card stack" style="background:var(--field)">${body}${list}</div>`;
}
function printView() {
  if (!C.timetable) return `<section class="card empty"><h2>No timetable yet</h2><p>Generate one first, then it can be viewed and printed here.</p><p style="margin-top:14px"><button class="btn pri" data-act="step" data-id="generate">Go to Generate</button></p></section>`;
  const tabs = [['whole', 'Whole college'], ['classes', 'Classes'], ['teachers', 'Staffs']];
  const hasPdf = !!(window.jspdf && window.jspdf.jsPDF);
  const dis = hasPdf ? '' : 'disabled';
  let pane = '';
  if (ui.tab === 'whole') {
    const subs = [], seen = new Set(); C.classes.forEach(s => (s.subjects || []).forEach(x => { const k = sCode(x.id) + x.name; if (!seen.has(k) && +x.periods) { seen.add(k); subs.push(x); } }));
    pane = `<div class="between"><p class="hint">One sheet for every class. The A3 PDF runs from top to bottom: days and periods down the page, classes across.</p><button class="btn pri" data-act="pdf" data-k="master" ${dis}>Download A3 PDF</button></div>
      ${edOn() ? editorPanel() : ''}<div class="tw" style="max-height:70vh">${masterTable(edOn())}</div>
      <details><summary>Codes used</summary><p class="hint" style="margin-top:6px"><b>Subjects:</b> ${subs.map(x => `<span class="mono">${esc(sCode(x.id))}</span> ${esc(x.name)}`).join(' · ')}</p><p class="hint" style="margin-top:6px"><b>Staffs:</b> ${C.teachers.map(t => `<span class="mono">${esc(t.code)}</span> ${esc(t.name)}`).join(' · ')}</p></details>`;
  } else if (ui.tab === 'classes') {
    const cid = ui.cls || (C.classes[0] || {}).id;
    pane = `<div class="between"><label class="f">Class<select data-ui="cls">${C.classes.map(c => `<option value="${esc(c.id)}" ${c.id === cid ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
      <div class="row" style="align-items:center"><label class="f">Paper<select data-ui="paper"><option value="a4" ${ui.paper === 'a4' ? 'selected' : ''}>A4</option><option value="a3" ${ui.paper === 'a3' ? 'selected' : ''}>A3</option></select></label>
      <button class="btn pri" data-act="pdf" data-k="class" ${dis}>This class</button><button class="btn" data-act="pdf" data-k="classes" ${dis}>All classes</button></div></div>
      ${edOn() ? editorPanel() : ''}<div class="tw">${sheetTable(classCell(cid), edOn() ? cid : '')}</div>
      <p class="hint"><b>Staffs:</b> ${classTeachers(cid).map(t => `<span class="mono">${esc(t.code)}</span> ${esc(t.name)}`).join(' · ') || 'None yet'}</p>`;
  } else {
    const tid = ui.tch || (C.teachers[0] || {}).id;
    pane = `<div class="between"><label class="f">Usthad<select data-ui="tch">${C.teachers.map(t => `<option value="${esc(t.id)}" ${t.id === tid ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select></label>
      <div class="row" style="align-items:center"><label class="f">Paper<select data-ui="paper"><option value="a4" ${ui.paper === 'a4' ? 'selected' : ''}>A4</option><option value="a3" ${ui.paper === 'a3' ? 'selected' : ''}>A3</option></select></label>
      <button class="btn pri" data-act="pdf" data-k="teacher" ${dis}>This usthad</button><button class="btn" data-act="pdf" data-k="teachers" ${dis}>All staffs</button></div></div>
      ${ui.edit ? '<div class="note">Usthad sheets follow the class timetables. To change a period, use the Whole college or Classes view.</div>' : ''}<div class="tw">${tid ? sheetTable(teacherCell(tid)) : ''}</div>`;
  }
  return `<section class="card stack"><div class="between"><div><h2>View & print</h2><p class="hint">Files download as PDF. Open them and print at the paper size shown.</p></div>${caps.canWrite && !stale() ? `<button class="btn ${ui.edit ? 'pri' : ''}" data-act="editMode">${ui.edit ? 'Done editing' : 'Edit timetable'}</button>` : ''}</div>
    ${stale() ? '<div class="note warn">Settings changed after this timetable was made. Generate again before printing.</div>' : ''}
    ${hasPdf ? '' : '<div class="note bad">The PDF maker did not load. Check the connection and reload.</div>'}
    <label class="f" style="max-width:220px">Day names on screen and in PDFs<select data-path="dayLang" data-re="1" ${caps.canWrite ? '' : 'disabled'}><option value="en" ${C.dayLang === 'en' ? 'selected' : ''}>English</option><option value="ar" ${C.dayLang === 'ar' ? 'selected' : ''}>Arabic</option><option value="both" ${C.dayLang === 'both' ? 'selected' : ''}>English and Arabic</option></select></label>
    <div class="tabs" role="group" aria-label="What to view">${tabs.map(([k, l]) => `<button data-act="tab" data-id="${k}" aria-pressed="${ui.tab === k}">${l}</button>`).join('')}</div>${pane}</section>`;
}

/* ---------- PDF ---------- */
const INK = [22, 33, 43], MUTE = [92, 104, 116], LINE = [190, 198, 206], TEAL = [32, 76, 148], PALE = [236, 240, 243], WHITE = [255, 255, 255];
/* The PDF maker cannot shape Arabic, so any text containing Arabic is drawn by the browser (Amiri) onto a canvas and placed as an image. */
const AR_RE = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;
const FIRST_STRONG = /[A-Za-z؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;
const hasAr = s => AR_RE.test(String(s));
const PX = 12, PT = 0.3528;
let mcx = null;
const fpx = size => size * PT * PX;
const fontStr = (size, bold) => (bold ? '700 ' : '400 ') + fpx(size).toFixed(2) + 'px Amiri, "Noto Naskh Arabic", serif';
const mctx = () => mcx || (mcx = document.createElement('canvas').getContext('2d'));
const isRtl = s => { const m = String(s).match(FIRST_STRONG); return !!(m && AR_RE.test(m[0])); };
function measure(doc, str, size, bold) {
  str = String(str);
  if (hasAr(str)) { const g = mctx(); g.font = fontStr(size, bold); return g.measureText(str).width / PX; }
  doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); return doc.getTextWidth(str);
}
function fitSize(doc, txt, maxW, size, min, bold) { let s = size; while (measure(doc, txt, s, bold) > maxW && s > min) s -= 0.25; return s; }
function wrapLines(doc, str, maxW, size, bold) {
  const words = String(str).split(/\s+/).filter(Boolean), out = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (cur && measure(doc, t, size, bold) > maxW) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}
function wrapFit(doc, txt, maxW, size, min, maxLines, bold) {
  let s = size, lines = wrapLines(doc, txt, maxW, s, bold);
  while ((lines.length > maxLines || lines.some(l => measure(doc, l, s, bold) > maxW)) && s > min) { s -= 0.5; lines = wrapLines(doc, txt, maxW, s, bold); }
  return { s, lines: lines.slice(0, maxLines) };
}
const imgCache = new Map();
function put(doc, str, x, y, o) {
  str = String(str); o = o || {};
  const size = o.size || 10, bold = !!o.bold, col = o.color || INK, al = o.align || 'left';
  if (!hasAr(str)) {
    doc.setFont('helvetica', o.italic ? 'italic' : bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(...col);
    doc.text(str, x, y, { align: al }); return;
  }
  const g = mctx(); g.font = fontStr(size, bold);
  const w = Math.ceil(g.measureText(str).width) + 4, asc = fpx(size) * 1.05, h = Math.ceil(asc + fpx(size) * 0.6);
  const key = [str, size, bold, col.join(',')].join('|');
  let url = imgCache.get(key);
  if (!url) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const k = c.getContext('2d'); k.font = fontStr(size, bold); k.fillStyle = 'rgb(' + col.join(',') + ')';
    k.textBaseline = 'alphabetic'; k.textAlign = 'left'; k.direction = isRtl(str) ? 'rtl' : 'ltr'; k.fillText(str, 2, asc);
    url = c.toDataURL('image/png'); imgCache.set(key, url);
  }
  const wm = w / PX; const xl = al === 'center' ? x - wm / 2 : al === 'right' ? x - wm : x;
  doc.addImage(url, 'PNG', xl, y - asc / PX, wm, h / PX, key, 'FAST');
}
function putVert(doc, str, cx, cy, size, col) {
  str = String(str);
  if (!hasAr(str)) { doc.setFont('helvetica', 'normal'); doc.setFontSize(size); doc.setTextColor(...col); doc.text(str, cx + size * 0.13, cy + doc.getTextWidth(str) / 2, { angle: 90 }); return; }
  const g = mctx(); g.font = fontStr(size, false);
  const w = Math.ceil(g.measureText(str).width) + 4, asc = fpx(size) * 1.05, h = Math.ceil(asc + fpx(size) * 0.6);
  const c = document.createElement('canvas'); c.width = h; c.height = w;
  const k = c.getContext('2d'); k.font = fontStr(size, false); k.fillStyle = 'rgb(' + col.join(',') + ')';
  k.textBaseline = 'alphabetic'; k.textAlign = 'left'; k.direction = isRtl(str) ? 'rtl' : 'ltr';
  k.translate(0, w); k.rotate(-Math.PI / 2); k.fillText(str, 2, asc);
  doc.addImage(c.toDataURL('image/png'), 'PNG', cx - h / PX / 2, cy - w / PX / 2, h / PX, w / PX, undefined, 'FAST');
}
async function ensureFonts() {
  try { if (document.fonts && document.fonts.load) await Promise.all([document.fonts.load('400 20px Amiri', 'ال'), document.fonts.load('700 20px Amiri', 'ال')]); } catch (e) {}
}
function dayLines(d, two) {
  const en = E.DAY_FULL[d], ar = DAY_AR[d], m = C.dayLang || 'en';
  return m === 'ar' ? [ar] : m === 'both' ? (two ? [en, ar] : [en + '  ' + ar]) : [en];
}

const legLH = size => size * 0.45 + 0.6;
function tw(doc, str, size, bold) { if (hasAr(str)) { const g = mctx(); g.font = fontStr(size, !!bold); return g.measureText(str).width / PX; } return measure(doc, str, size, bold); }
function legendFlow(doc, items, x0, y, maxW, size, draw) {
  let x = x0, line = 0; const lh = legLH(size);
  for (const it of items) {
    const w = (it.rgb ? 4.8 : 0) + tw(doc, it.txt, size) + 6;
    if (x > x0 && x + w > x0 + maxW) { x = x0; line++; }
    if (draw) { const yy = y + line * lh; if (it.rgb) { doc.setFillColor(...it.rgb); doc.setDrawColor(...LINE); doc.setLineWidth(0.1); doc.rect(x, yy - size * 0.32, 3.2, 3, 'FD'); } put(doc, it.txt, x + (it.rgb ? 4.8 : 0), yy, { size, color: INK }); }
    x += w;
  }
  return items.length ? line + 1 : 0;
}
function pdfMaster() {
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a3' });
  const W = 420, H = 297, M = 8, dayW = 26, clW = 24, bkW = 9, nC = C.classes.length;
  const br = C.periods.breaks.slice().sort((a, b) => a.after - b.after), t = C.periods.times;
  const pw = (W - 2 * M - dayW - clW - br.length * bkW) / P, xs = []; let xx = M + dayW + clW;
  for (let p = 0; p < P; p++) { xs.push(xx); xx += pw; if (br.find(b => +b.after === p + 1)) xx += bkW; }
  const used = new Set(); C.classes.forEach(c => ((C.timetable.grid[c.id]) || []).forEach(g => { if (g) used.add(g.t); }));
  const staffs = C.teachers.filter(x => used.has(x.id)).sort((a, b) => String(a.code).localeCompare(String(b.code))).map(x => ({ txt: x.code + '  ' + x.name, rgb: staffFill(x.id) }));
  const subs = [], seen = new Set(); C.classes.forEach(c => (c.subjects || []).forEach(x => { const k = String(x.name).trim().toLowerCase(); if (+x.periods && !seen.has(k)) { seen.add(k); subs.push({ txt: sCode(x.id) + '  ' + x.name }); } }));
  const LS = 6.5, nS = legendFlow(doc, staffs, 0, 0, W - 2 * M, LS, false), nB = legendFlow(doc, subs, 0, 0, W - 2 * M, LS, false);
  const legH = (nS + nB) * legLH(LS) + 2 * 4 + 4;
  const titleH = 9, hdrH = 10, top = M, avail = H - M - legH - top - titleH - hdrH - 1;
  const rowsFit = Math.floor(avail / 6.2), dpp0 = Math.max(1, Math.min(D, Math.floor(rowsFit / Math.max(1, nC)))), pages = Math.ceil(D / dpp0), dpp = Math.ceil(D / pages);
  const rowH = Math.min(26, avail / (dpp * Math.max(1, nC)));
  for (let pg = 0; pg < pages; pg++) {
    if (pg) doc.addPage();
    const d0 = pg * dpp, d1 = Math.min(D, d0 + dpp), nd = d1 - d0, rows = nd * nC, y1 = top + titleH, yb = y1 + hdrH, hb = rows * rowH, xr = W - M;
    put(doc, ttTitle(), W / 2, top + 6.2, { size: 13, bold: true, align: 'center' });
    if (pages > 1) put(doc, 'page ' + (pg + 1) + ' of ' + pages, xr - 2, top + 6, { size: 7, color: MUTE, align: 'right' });
    doc.setFillColor(...PALE); doc.rect(M, y1, xr - M, hdrH, 'F');
    for (let p = 0; p < P; p++) {
      put(doc, String(p + 1), xs[p] + pw / 2, y1 + 4.4, { size: 8.5, bold: true, align: 'center' });
      put(doc, ((t[p] || {}).s || '') + '-' + ((t[p] || {}).e || ''), xs[p] + pw / 2, y1 + 8, { size: 5, color: MUTE, align: 'center' });
    }
    br.forEach(b => { const bx = xs[b.after - 1] + pw; doc.setFillColor(255, 255, 255); doc.rect(bx, y1, bkW, hdrH + hb, 'F'); });
    for (let r = 0; r < rows; r++) {
      const d = d0 + ((r / nC) | 0), cl = C.classes[r % nC], y = yb + r * rowH;
      put(doc, cl.name, M + dayW + 2, y + rowH / 2 + 1, { size: fitSize(doc, cl.name, clW - 3, 8, 4.5, true), bold: true });
      for (let p = 0; p < P; p++) {
        const c = slotCell(cl.id, d * P + p); if (!c) continue;
        const cx = xs[p] + pw / 2; doc.setFillColor(...staffFill(c.t)); doc.rect(xs[p], y, pw, rowH, 'F');
        const sc = sCode(c.s), tc = tCode(c.t);
        if (rowH >= 6) {
          put(doc, sc, cx, y + rowH / 2 - 0.1, { size: fitSize(doc, sc, pw - 1.5, 8, 4, true), bold: true, align: 'center' });
          put(doc, tc, cx, y + rowH / 2 + 3, { size: fitSize(doc, tc, pw - 1.5, 6.4, 3.8, false), color: [48, 58, 70], align: 'center' });
        } else { const one = sc + ' · ' + tc; put(doc, one, cx, y + rowH / 2 + 1, { size: fitSize(doc, one, pw - 1.5, 6.5, 3.6, true), bold: true, align: 'center' }); }
      }
    }
    for (let k = 0; k < nd; k++) {
      const dl = dayLines(d0 + k, true), cy = yb + (k * nC + nC / 2) * rowH;
      if (dl.length === 1) put(doc, dl[0], M + dayW / 2, cy + 1.2, { size: 10, bold: true, align: 'center' });
      else { put(doc, dl[0], M + dayW / 2, cy - 1, { size: 10, bold: true, align: 'center' }); put(doc, dl[1], M + dayW / 2, cy + 5, { size: 11, bold: true, align: 'center' }); }
    }
    br.forEach(b => { const bx = xs[b.after - 1] + pw; putVert(doc, b.label || 'Break', bx + bkW / 2, yb + hb / 2, 9, INK); });
    const edges = [M]; br.forEach(b => { const cx = xs[b.after - 1] + pw; edges.push(cx, cx + bkW); }); edges.push(xr);
    const rowLine = (y, x0, w) => { doc.setLineWidth(w); doc.setDrawColor(...INK); for (let e = 0; e < edges.length; e += 2) { const a = Math.max(x0, edges[e]), b = edges[e + 1]; if (b > a) doc.line(a, y, b, y); } };
    for (let r = 1; r < rows; r++) if (r % nC) rowLine(yb + r * rowH, M + dayW, 0.12);
    // vertical rules
    doc.setDrawColor(...INK); doc.setLineWidth(0.12);
    for (let p = 0; p < P; p++) { doc.line(xs[p], y1, xs[p], yb + hb); doc.line(xs[p] + pw, y1, xs[p] + pw, yb + hb); }
    doc.setLineWidth(0.4); doc.line(M + dayW, y1, M + dayW, yb + hb); doc.line(M + dayW + clW, y1, M + dayW + clW, yb + hb);
    br.forEach(b => { const bx = xs[b.after - 1] + pw; doc.line(bx, y1, bx, yb + hb); doc.line(bx + bkW, y1, bx + bkW, yb + hb); });
    for (let k = 1; k < nd; k++) rowLine(yb + k * nC * rowH, M, 0.5);
    doc.setLineWidth(0.4); doc.line(M, y1, xr, y1);
    doc.setLineWidth(0.6); doc.rect(M, top, xr - M, titleH + hdrH + hb);
    let ly = yb + hb + 7;
    put(doc, 'Staffs', M, ly, { size: 7, bold: true }); ly += 3.6; ly += legendFlow(doc, staffs, M, ly, W - 2 * M, LS, true) * legLH(LS) + 2.4;
    put(doc, 'Subjects', M, ly, { size: 7, bold: true }); ly += 3.6; legendFlow(doc, subs, M, ly, W - 2 * M, LS, true);
  }
  return doc;
}
function drawSheet(doc, o) {
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 10;
  const br = C.periods.breaks.slice().sort((a, b) => a.after - b.after), t = C.periods.times;
  const dayW = 26, bkW = 9, pw = (W - 2 * M - dayW - br.length * bkW) / P;
  put(doc, o.title, M, M + 5, { size: 16, bold: true });
  put(doc, o.sub, M, M + 10.5, { size: 9, color: MUTE });
  put(doc, C.name + (C.year ? '  ·  ' + C.year : ''), W - M, M + 5, { size: 9, color: MUTE, align: 'right' });
  const legN = o.legendItems && o.legendItems.length ? legendFlow(doc, o.legendItems, M, 0, W - 2 * M, 7.5, false) : 0, legH = legN ? legN * legLH(7.5) + 5 : 0;
  const y0 = M + 15, hdrH = 12, foot = 9, rowH = (H - M - foot - legH - y0 - hdrH) / D;
  const xs = []; let x = M + dayW;
  for (let p = 0; p < P; p++) { xs.push(x); x += pw; if (br.find(b => +b.after === p + 1)) x += bkW; }
  doc.setFillColor(...TEAL); doc.rect(M, y0, W - 2 * M, hdrH, 'F');
  put(doc, 'Day', M + 3, y0 + 7, { size: 9, bold: true, color: WHITE });
  for (let p = 0; p < P; p++) {
    put(doc, 'Period ' + (p + 1), xs[p] + pw / 2, y0 + 5, { size: 9, bold: true, color: WHITE, align: 'center' });
    put(doc, ((t[p] || {}).s || '') + ' - ' + ((t[p] || {}).e || ''), xs[p] + pw / 2, y0 + 9.2, { size: 7, color: WHITE, align: 'center' });
  }
  const yb = y0 + hdrH;
  br.forEach(b => {
    const bx = xs[b.after - 1] + pw; doc.setFillColor(...PALE); doc.rect(bx, yb, bkW, rowH * D, 'F');
    putVert(doc, b.label || 'Break', bx + bkW / 2, yb + rowH * D / 2, 7, MUTE);
  });
  for (let d = 0; d < D; d++) {
    const y = yb + d * rowH, dl = dayLines(d, true);
    if (dl.length === 1) put(doc, dl[0], M + 3, y + rowH / 2 + 1.2, { size: 10, bold: true });
    else { put(doc, dl[0], M + 3, y + rowH / 2 - 0.8, { size: 10, bold: true }); put(doc, dl[1], M + 3, y + rowH / 2 + 4.6, { size: 11, bold: true }); }
    for (let p = 0; p < P; p++) {
      const c = o.cell(d * P + p); if (!c) continue;
      if (c.off) { doc.setFillColor(...PALE); doc.rect(xs[p], y, pw, rowH, 'F'); put(doc, 'Leave', xs[p] + pw / 2, y + rowH / 2 + 1, { size: 8, color: MUTE, italic: true, align: 'center' }); continue; }
      if (c.h != null) { doc.setFillColor(...hsl2rgb(c.h, 0.68, c.alt ? 0.76 : 0.86)); doc.rect(xs[p], y, pw, rowH, 'F'); }
      const A = wrapFit(doc, c.a, pw - 4, 10, 6.5, 3, true), B = wrapFit(doc, c.b, pw - 4, 8, 5.5, 2, false);
      const lh = A.s * 0.40 * 1.15, bh = B.s * 0.40 * 1.15, total = A.lines.length * lh + 1.5 + B.lines.length * bh;
      let yy = y + (rowH - total) / 2 + lh * 0.8;
      A.lines.forEach(l => { put(doc, l, xs[p] + pw / 2, yy, { size: A.s, bold: true, align: 'center' }); yy += lh; }); yy += 1.2;
      B.lines.forEach(l => { put(doc, l, xs[p] + pw / 2, yy, { size: B.s, color: [48, 58, 70], bold: !!c.sid && !!o.codes, align: 'center' }); yy += bh; });
    }
  }
  doc.setDrawColor(...LINE); doc.setLineWidth(0.15);
  for (let d = 0; d <= D; d++) doc.line(M, yb + d * rowH, W - M, yb + d * rowH);
  doc.line(M + dayW, yb, M + dayW, yb + D * rowH);
  for (let p = 0; p < P; p++) doc.line(xs[p] + pw, yb, xs[p] + pw, yb + D * rowH);
  doc.setDrawColor(...INK); doc.setLineWidth(0.5); doc.rect(M, y0, W - 2 * M, hdrH + D * rowH);
  if (legN) legendFlow(doc, o.legendItems, M, yb + D * rowH + 6, W - 2 * M, 7.5, true);
  put(doc, o.foot || '', M, H - M + 1, { size: 7.5, color: MUTE });
  put(doc, 'Generated ' + new Date(C.timetable.at).toLocaleDateString(), W - M, H - M + 1, { size: 7.5, color: MUTE, align: 'right' });
}
function pdfSheets(kind, ids) {
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: ui.paper });
  ids.forEach((id, i) => {
    if (i) doc.addPage();
    if (kind === 'class') { const cl = C.classes.find(c => c.id === id);
      drawSheet(doc, { title: cl.name, sub: 'Class timetable' + (cl.stream ? ' · ' + cl.stream : ''), cell: classCell(id), codes: true, legendItems: classTeachers(id).map(t => ({ txt: t.code + '  ' + t.name, rgb: staffFill(t.id) })), foot: 'Saturday to Thursday · Friday off' }); }
    else { const t = teacherOf(id), sch = teacherSched(id), n = Object.keys(sch).length, days = new Set(Object.keys(sch).map(s => (s / P) | 0)).size;
      drawSheet(doc, { title: t.name, sub: roleShort(t.role) + ' · usthad timetable', cell: teacherCell(id), foot: n + ' periods a week' + (days ? ' · about ' + (n / days).toFixed(1) + ' on each day taught' : '') }); }
  });
  return doc;
}
const fname = s => (String(s).replace(/[^\p{L}\p{N}\-_ ]+/gu, '').trim().replace(/\s+/g, '-') || 'timetable');
async function savePdf(doc, name) {
  const blob = doc.output('blob');
  if (caps.dl) {
    try { await caps.dl.save({ filename: name, data: blob }); toast('Saved ' + name); }
    catch (e) { const c = e && e.code; if (c === 'declined') return; toast(c === 'host_unavailable' ? 'This app cannot save files. Open the page in a browser.' : 'Could not save the file (' + (c || 'error') + ').'); }
  } else {
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
    catch (e) { toast('Downloads are not available here.'); }
  }
}
async function doPdf(k) {
  if (!(window.jspdf && window.jspdf.jsPDF)) { toast('The PDF maker did not load.'); return; }
  const base = fname(C.name);
  try {
    await ensureFonts();
    if (k === 'master') return await savePdf(pdfMaster(), base + '-all-classes-A3.pdf');
    if (k === 'class') { const cl = C.classes.find(c => c.id === ui.cls) || C.classes[0]; return await savePdf(pdfSheets('class', [cl.id]), base + '-' + fname(cl.name) + '.pdf'); }
    if (k === 'classes') return await savePdf(pdfSheets('class', C.classes.map(c => c.id)), base + '-classes-' + ui.paper.toUpperCase() + '.pdf');
    if (k === 'teacher') { const t = teacherOf(ui.tch) || C.teachers[0]; return await savePdf(pdfSheets('teacher', [t.id]), base + '-' + fname(t.name) + '.pdf'); }
    if (k === 'teachers') return await savePdf(pdfSheets('teacher', C.teachers.filter(t => Object.keys(teacherSched(t.id)).length).map(t => t.id)), base + '-staffs-' + ui.paper.toUpperCase() + '.pdf');
  } catch (e) { toast('Could not build the PDF: ' + (e && e.message)); }
}

/* ---------- generate ---------- */
async function runGenerate() {
  const v = E.validate(C); if (v.errors.length || (ui.gen && ui.gen.running)) { render(); return; }
  const cur = C; ui.gen = { running: true, pct: 0 }; render();
  let grid = null, best = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const solver = E.Solver(C, v.dist.blocks, E.iterationsFor(C));
    while (!solver.done) {
      solver.step(15000);
      const pct = Math.min(99, Math.floor(solver.iter / solver.total * 100)); ui.gen.pct = pct;
      const b = $('#genbar'), l = $('#genpct'); if (b) b.style.width = pct + '%'; if (l) l.textContent = pct + '%';
      await new Promise(r => setTimeout(r, 0));
      if (C !== cur) { ui.gen = null; return; }
    }
    const g = solver.result(), an = E.analyse(C, g);
    if (!best || an.errors < best.errors || (an.errors === best.errors && an.issues.length < best.issues)) { best = { errors: an.errors, issues: an.issues.length }; grid = g; }
    if (!best.errors) break;
    ui.gen.pct = 0;
  }
  C.timetable = { grid, at: Date.now(), sig: sig(C) };
  ui.gen = null; touch(); render();
  const a = E.analyse(C, grid);
  toast(a.errors ? a.errors + ' clash' + (a.errors > 1 ? 'es' : '') + ' could not be avoided. See the list.' : 'Timetable ready.');
}

/* ---------- events ---------- */
function armed(key, fn) { if (ui.confirm === key) { ui.confirm = ''; fn(); } else { ui.confirm = key; render(); setTimeout(() => { if (ui.confirm === key) { ui.confirm = ''; render(); } }, 4000); } }
function act(a, el) {
  const d = el.dataset, i = +d.i, j = +d.j;
  const edit = fn => { fn(); touch(); render(); };
  switch (a) {
    case 'open': return open(d.id, 'periods');
    case 'home': return go('home');
    case 'step': ui.confirm = ''; return go('ws', d.id);
    case 'addCollege': { const n = ($('#newName').value || '').trim(); if (!n) { toast('Enter the college name first.'); return; }
      createCollege(newCollege(n)).then(id => open(id, 'periods')).catch(e => toast('Could not add the college: ' + sbMsg(e))); return; }
    case 'sample': { createCollege(normalize(makeSample())).then(id => open(id, 'periods')).catch(e => toast('Could not add the sample: ' + sbMsg(e))); return; }
    case 'reload': return reloadCollege();
    case 'authTab': ui.authTab = d.id; ui.authErr = ''; ui.authMsg = ''; return render();
    case 'signout': return (async () => { await flush(); if (SB.c) await SB.c.auth.signOut(); })();
    case 'users': return goUsers();
    case 'delCollege': return armed('dcol', async () => {
      try { await flush(); const { error } = await SB.c.from('colleges').delete().eq('id', curId); if (error) throw error;
        delete colleges[curId]; C = null; curId = null; dirty = false; toast('College deleted.'); go('home'); }
      catch (e) { toast('Could not delete: ' + sbMsg(e)); } });
    case 'rmMember': return usersAct(async () => { const { error } = await SB.c.from('college_members').delete().eq('college_id', d.college).eq('user_id', d.user); if (error) throw error; });
    case 'lunch': C.periods.breaks.forEach((b, k) => { b.lunch = k === i; }); touch(); return render();
    case 'addBreak': {
      const used = new Set(C.periods.breaks.map(b => b.type)), ty = BTYPES.find(x => !used.has(x)); if (!ty) { toast('All three breaks are already added.'); return; }
      const taken = new Set(C.periods.breaks.map(b => +b.after)), after = [{ 'Breakfast': 2, 'Lunch Break': 4, 'Interval': 6 }[ty], 2, 3, 4, 5, 6, 1, 7].find(n => !taken.has(n)) || 2;
      return edit(() => { C.periods.breaks.push({ after, type: ty, label: ty, min: ty === 'Lunch Break' ? 45 : 15, lunch: ty === 'Lunch Break' }); hookTimes(); }); }
    case 'delBreak': return edit(() => { C.periods.breaks.splice(i, 1); hookTimes(); });
    case 'addClass': return edit(() => { C.classes.push({ id: uid(), name: 'Class ' + (C.classes.length + 1), stream: '', subjects: [] }); });
    case 'delClass': return armed('dc' + i, () => edit(() => { const c = C.classes[i]; Object.keys(C.assign).forEach(k => { if (k.startsWith(c.id + '|')) delete C.assign[k]; }); if (C.timetable) delete C.timetable.grid[c.id]; C.classes.splice(i, 1); }));
    case 'addSubject': return edit(() => { const cl = C.classes[i], rest = N - sumPeriods(cl); cl.subjects.push({ id: uid(), name: '', code: '', periods: Math.min(6, Math.max(1, rest)) }); });
    case 'delSubject': return edit(() => { const cl = C.classes[i], s = cl.subjects[j]; delete C.assign[E.aKey(cl.id, s.id)]; cl.subjects.splice(j, 1); });
    case 'addTeacher': return edit(() => { const t = { id: uid(), name: '', code: '', role: 'Usthad', periods: 24, off: [], codeAuto: true }; C.teachers.push(t); ui.openT = ''; });
    case 'delTeacher': return armed('dt' + i, () => edit(() => { const t = C.teachers[i]; Object.keys(C.assign).forEach(k => { C.assign[k] = C.assign[k].filter(x => x !== t.id); if (!C.assign[k].length) delete C.assign[k]; }); C.teachers.splice(i, 1); }));
    case 'whenToggle': ui.openS = ui.openS === d.id ? '' : d.id; return render();
    case 'whenCell': { const sb = C.classes[i].subjects[j], a = new Set(sb.allow || []), x = +d.s; a.has(x) ? a.delete(x) : a.add(x); return setAllow(sb, a); }
    case 'whenDay': { const sb = C.classes[i].subjects[j], a = new Set(sb.allow || []), sl = Array.from({ length: P }, (_, p) => +d.d * P + p), all = sl.every(x => a.has(x)); sl.forEach(x => all ? a.delete(x) : a.add(x)); return setAllow(sb, a); }
    case 'whenPeriod': { const sb = C.classes[i].subjects[j], a = new Set(sb.allow || []), sl = Array.from({ length: E.D }, (_, dd) => dd * P + +d.p), all = sl.every(x => a.has(x)); sl.forEach(x => all ? a.delete(x) : a.add(x)); return setAllow(sb, a); }
    case 'whenClear': return setAllow(C.classes[i].subjects[j], new Set());
    case 'toggleLeaves': ui.openT = ui.openT === C.teachers[i].id ? '' : C.teachers[i].id; return render();
    case 'leaveCell': { const t = C.teachers[i], s = +d.s, k = t.off.indexOf(s); if (k < 0) t.off.push(s); else t.off.splice(k, 1); return edit(() => {}); }
    case 'leaveDay': { const t = C.teachers[i], dd = +d.d, slots = Array.from({ length: P }, (_, p) => dd * P + p), all = slots.every(s => t.off.includes(s));
      t.off = all ? t.off.filter(s => !slots.includes(s)) : Array.from(new Set(t.off.concat(slots))); return edit(() => {}); }
    case 'clearLeaves': return edit(() => { C.teachers[i].off = []; });
    case 'delAssign': return edit(() => { C.assign[d.k] = (C.assign[d.k] || []).filter(x => x !== d.id); if (!C.assign[d.k].length) delete C.assign[d.k]; });
    case 'copyAssign': return edit(() => { const src = C.classes.find(c => c.id === d.id);
      C.classes.filter(c => c.id !== src.id).forEach(c => c.subjects.forEach(s => { const q = src.subjects.find(x => sameSub(x, s)); const v = q && C.assign[E.aKey(src.id, q.id)]; if (v) C.assign[E.aKey(c.id, s.id)] = v.slice(); }));
      toast('Copied staffs to the other classes with the same subjects.'); });
    case 'generate': return runGenerate();
    case 'theme': return toggleTheme();
    case 'tab': ui.tab = d.id; return render();
    case 'editMode': ui.edit = !ui.edit; ui.sel = null; ui.swap = false; ui.edSub = ''; ui.edT = ''; return render();
    case 'cellClose': ui.sel = null; ui.swap = false; return render();
    case 'cell': {
      if (!edOn()) return;
      const cid = d.cid, sl = +d.s;
      if (ui.swap && ui.sel && ui.sel.cid === cid && ui.sel.s !== sl) {
        const g = C.timetable.grid[cid] || (C.timetable.grid[cid] = Array(N).fill(null));
        const x = g[ui.sel.s] || null; g[ui.sel.s] = g[sl] || null; g[sl] = x;
        C.timetable.edited = Date.now(); ui.sel = { cid, s: sl }; ui.swap = false; ui.edSub = ''; ui.edT = ''; touch(); return render();
      }
      if (ui.swap && ui.sel && ui.sel.cid !== cid) { toast('Swap works inside one class. Pick a period of the same class.'); return; }
      ui.sel = { cid, s: sl }; ui.swap = false; ui.edSub = ''; ui.edT = ''; return render();
    }
    case 'cellSwap': ui.swap = !ui.swap; return render();
    case 'cellApply': {
      if (!ui.sel) return; const g = C.timetable.grid[ui.sel.cid] || (C.timetable.grid[ui.sel.cid] = Array(N).fill(null));
      if (ui.edSub === '-' || ui.edSub === '') g[ui.sel.s] = null;
      else { if (!ui.edT) { toast('Choose a usthad.'); return; } g[ui.sel.s] = { s: ui.edSub, t: ui.edT }; }
      C.timetable.edited = Date.now(); touch(); return render();
    }
    case 'pdf': return doPdf(d.k);
  }
}
function setAllow(sb, set) { const a = [...set].sort((x, y) => x - y); if (a.length) sb.allow = a; else delete sb.allow; touch(); render(); }
function hookTimes() { C.periods.breaks.sort((a, b) => a.after - b.after); C.periods.times = E.computeTimes(C.periods.start, C.periods.len, C.periods.breaks); }
function setPath(el) {
  const keys = el.dataset.path.split('.'); let o = C;
  for (let k = 0; k < keys.length - 1; k++) o = o[keys[k]];
  const last = keys[keys.length - 1];
  let val = el.value; if (el.type === 'number' || el.dataset.t === 'num') { val = Math.max(0, +val || 0); }
  o[last] = val;
  const hook = el.dataset.hook;
  if (hook === 'times') { hookTimes(); touch(); return render(); }
  if (hook === 'role') { const t = o; t.periods = roleDef(t.role); touch(); return render(); }
  if (hook === 'tname') { if (o.codeAuto !== false) { const taken = new Set(C.teachers.filter(x => x !== o).map(x => x.code)); o.code = mkCode(o.name, taken, 3); const c = el.closest('tr').querySelector('input.code'); if (c) c.value = o.code; } }
  if (hook === 'tcode') { o.code = String(val).toUpperCase().slice(0, 4); o.codeAuto = false; el.value = o.code; }
  if (hook === 'sname') { if (o.autoCode !== false && !o.code) { o.code = mkCode(o.name, null, 4); const c = el.closest('tr').querySelector('input.code'); if (c) c.value = o.code; } }
  if (hook === 'scode') { o.code = String(val).toUpperCase().slice(0, 6); o.autoCode = false; el.value = o.code; }
  if (hook === 'speriods') { const m = document.querySelector('[data-meter="' + el.dataset.si + '"]'); if (m) m.innerHTML = meterHTML(C.classes[+el.dataset.si]); }
  touch();
  if (el.dataset.re) render();
}
function copySubjects(srcId, dstId) {
  const src = C.classes.find(c => c.id === srcId), dst = C.classes.find(c => c.id === dstId); if (!src || !dst) return;
  dst.subjects = src.subjects.map(sb => { const n = Object.assign({}, sb, { id: uid() }); if (sb.allow) n.allow = sb.allow.slice(); const v = C.assign[E.aKey(src.id, sb.id)]; if (v) C.assign[E.aKey(dst.id, n.id)] = v.slice(); return n; });
  if (!dst.stream) dst.stream = src.stream;
  touch(); render(); toast('Copied subjects and staffs from ' + (src.name || 'the other class') + '.');
}
function onChange(e) {
  const el = e.target;
  if (el.dataset && el.dataset.addmember && el.value) { const u = el.dataset.addmember, c = el.value; return usersAct(async () => { const { error } = await SB.c.from('college_members').insert({ college_id: c, user_id: u }); if (error) throw error; }); }
  if (el.dataset && el.dataset.setrole) { const u = el.dataset.setrole, r = el.value; return usersAct(async () => { const { error } = await SB.c.from('profiles').update({ role: r }).eq('id', u); if (error) throw error; }); }
  if (el.dataset && el.dataset.bt !== undefined && C) { const b = C.periods.breaks[+el.dataset.bt]; if (b) { b.type = el.value; b.label = el.value; b.lunch = el.value === 'Lunch Break'; hookTimes(); touch(); render(); } return; }
  if (el.dataset && el.dataset.path && C) return setPath(el);
  if (el.dataset && el.dataset.copyfrom && el.value) { copySubjects(el.value, el.dataset.copyfrom); return; }
  if (el.dataset && el.dataset.assign && el.value) { const k = el.dataset.assign; C.assign[k] = (C.assign[k] || []).concat(el.value); touch(); return render(); }
  if (el.dataset && el.dataset.ui === 'edSubSel') { ui.edSub = el.value; ui.edT = ''; return render(); }
  if (el.dataset && el.dataset.ui) { ui[el.dataset.ui] = el.value; return render(); }
}
function onClick(e) {
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  if (el.type === 'radio' && el.dataset.act !== 'lunch') return;
  act(el.dataset.act, el);
}

function render() {
  const y = window.scrollY, ae = document.activeElement, aid = ae && ae.id;
  $('#app').innerHTML = view === 'auth' ? authView() : view === 'recover' ? recoverView() : view === 'users' ? usersView() : view === 'home' || !C ? homeView() : wsView();
  const root = $('#app'); if (root.querySelectorAll) root.querySelectorAll('input[type=text]').forEach(i => i.setAttribute('dir', 'auto'));
  if (view === 'ws' && C) { const s = $('#savestate'); if (s) s.replaceWith(saveEl()); }
  const nv = $('.nav'), cur = nv && nv.querySelector && nv.querySelector('[aria-current="true"]');
  if (cur && nv.scrollWidth > nv.clientWidth) nv.scrollLeft = cur.offsetLeft - (nv.clientWidth - cur.offsetWidth) / 2;
  window.scrollTo(0, y);
}
document.addEventListener('click', onClick);
document.addEventListener('change', onChange);
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('td[data-act="cell"]')) { e.preventDefault(); act('cell', e.target); } });
document.addEventListener('submit', e => { const f = e.target.closest && e.target.closest('[data-form]'); if (f) { e.preventDefault(); onForm(f); } });
window.addEventListener('hashchange', () => { if (caps.loaded) route(); });
window.addEventListener('pagehide', () => { if (dirty) flush(); });
if (window.__TT_TEST) window.__tt = { ui, SB, caps, normalize, unpack, pack, act, render, get C() { return C; }, setC(c) { C = c; curId = 'test'; view = 'ws'; }, setStep(s) { step = s; }, ui, sig, pdfMaster, pdfSheets };
if (window.__TT_TEST) { caps.loaded = true; }
else initCaps();
})();
