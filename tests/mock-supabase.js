// Stand-in for supabase-js: in-memory tables + simple RLS rules mirroring schema.sql. Used only by ui.test.js.
(function () {
  const now = () => new Date(Date.now()).toISOString().replace('Z', '') + String(Math.floor(Math.random() * 1000)).padStart(3, '0') + '+00:00';
  const DB = window.__DB = { users: {}, profiles: [], colleges: [], members: [], session: null, listeners: [], chans: [], log: [] };
  let n = 0; const uuid = () => 'id-' + (++n);
  const me = () => DB.session && DB.session.user;
  const prof = () => me() && DB.profiles.find(p => p.id === me().id);
  const isSuper = () => !!prof() && prof().role === 'super';
  const member = cid => !!me() && DB.members.some(m => m.college_id === cid && m.user_id === me().id);
  const emit = (ev, s) => DB.listeners.forEach(f => f(ev, s));
  function broadcast(type, nw, old) { DB.chans.forEach(c => c.cbs.forEach(cb => cb({ eventType: type, new: nw, old }))); }
  window.__other = (id, patch) => { const r = DB.colleges.find(c => c.id === id); Object.assign(r, patch, { updated_at: now(), updated_by: 'someone-else' }); broadcast('UPDATE', JSON.parse(JSON.stringify(r)), {}); };
  function builder(t) {
    const q = { t, op: 'select', cols: '*', f: [], ord: null, body: null, ret: false, one: null };
    const api = {
      select(c) { if (q.op === 'select') q.cols = c || '*'; else q.ret = true; return api; },
      insert(b) { q.op = 'insert'; q.body = b; return api; },
      update(b) { q.op = 'update'; q.body = b; return api; },
      delete() { q.op = 'delete'; return api; },
      eq(k, v) { q.f.push([k, v]); return api; },
      order(k) { q.ord = k; return api; },
      maybeSingle() { q.one = 'maybe'; return api; },
      single() { q.one = 'single'; return api; },
      then(res, rej) { return run().then(res, rej); }
    };
    function table() { return t === 'profiles' ? DB.profiles : t === 'colleges' ? DB.colleges : DB.members; }
    function visible(r) {
      if (!me()) return false;
      if (t === 'profiles') return isSuper() || r.id === me().id;
      if (t === 'colleges') return isSuper() || member(r.id);
      return isSuper() || r.user_id === me().id;
    }
    async function run() {
      await new Promise(r => setTimeout(r, 5));
      const err = m => ({ data: null, error: { message: m } });
      const rows = table().filter(r => visible(r) && q.f.every(([k, v]) => r[k] === v));
      const proj = r => { if (q.cols === '*' || t !== 'colleges') return JSON.parse(JSON.stringify(r)); const o = {}; q.cols.split(',').forEach(c => { c = c.trim(); o[c] = JSON.parse(JSON.stringify(r[c])); }); return o; };
      if (q.op === 'select') {
        let out = rows.map(proj); if (q.ord) out.sort((a, b) => String(a[q.ord]).localeCompare(String(b[q.ord])));
        if (q.one) return { data: out[0] || null, error: null };
        return { data: out, error: null };
      }
      if (q.op === 'insert') {
        if (t === 'colleges') { if (!isSuper()) return err('new row violates row-level security policy for table "colleges"'); const r = Object.assign({ id: uuid(), created_at: now(), updated_at: now() }, q.body); DB.colleges.push(r); broadcast('INSERT', JSON.parse(JSON.stringify(r)), {}); return { data: q.one ? { id: r.id, updated_at: r.updated_at } : [{ id: r.id, updated_at: r.updated_at }], error: null }; }
        if (t === 'college_members') { if (!isSuper()) return err('new row violates row-level security policy for table "college_members"'); DB.members.push(Object.assign({}, q.body)); return { data: null, error: null }; }
        return err('not allowed');
      }
      if (q.op === 'update') {
        if (t === 'profiles') { if (!isSuper()) return { data: [], error: null }; rows.forEach(r => Object.assign(r, q.body)); return { data: rows, error: null }; }
        if (t === 'colleges') { rows.forEach(r => { Object.assign(r, q.body, { updated_at: now() }); }); rows.forEach(r => broadcast('UPDATE', JSON.parse(JSON.stringify(r)), {})); return { data: rows.map(r => ({ updated_at: r.updated_at })), error: null }; }
      }
      if (q.op === 'delete') {
        if (!isSuper()) return { data: null, error: null };
        const arr = table(); rows.forEach(r => { arr.splice(arr.indexOf(r), 1); if (t === 'colleges') { DB.members = DB.members.filter(m => m.college_id !== r.id); broadcast('DELETE', null, { id: r.id }); } });
        return { data: null, error: null };
      }
    }
    return api;
  }
  window.supabase = { createClient() {
    return {
      auth: {
        onAuthStateChange(f) { DB.listeners.push(f); setTimeout(() => f('INITIAL_SESSION', DB.session), 5); return { data: { subscription: {} } }; },
        async signInWithPassword({ email, password }) { const u = DB.users[email]; if (!u || u.password !== password) return { data: null, error: { message: 'Invalid login credentials' } }; DB.session = { user: { id: u.id, email } }; emit('SIGNED_IN', DB.session); return { data: { session: DB.session }, error: null }; },
        async signUp({ email, password, options }) { if (DB.users[email]) return { data: null, error: { message: 'User already registered' } }; const id = uuid(); DB.users[email] = { id, password }; DB.profiles.push({ id, email, full_name: (options && options.data && options.data.full_name) || '', role: DB.profiles.length ? 'user' : 'user' }); if (DB.noConfirm) { DB.session = { user: { id, email } }; emit('SIGNED_IN', DB.session); return { data: { session: DB.session }, error: null }; } return { data: { session: null }, error: null }; },
        async signOut() { DB.session = null; emit('SIGNED_OUT', null); return { error: null }; },
        async resetPasswordForEmail(e) { DB.log.push('reset:' + e); return { error: null }; },
        async updateUser(p) { DB.log.push('pw:' + p.password); return { error: null }; }
      },
      from: builder,
      channel() { const c = { cbs: [], on(_, __, cb) { c.cbs.push(cb); return c; }, subscribe() { DB.chans.push(c); return c; } }; return c; },
      removeChannel(c) { DB.chans = DB.chans.filter(x => x !== c); }
    };
  } };
})();
