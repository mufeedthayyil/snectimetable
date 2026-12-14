// Placement rules: allowed days/periods per subject, run through the real engine.
const E = require('../src/engine.js'); global.Engine = E; const mk = require('../src/sample.js');
let fails = 0; const ok = (n, c, x) => { console.log((c ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!c) fails++; };
const P = E.P, THU = 5;
for (let run = 0; run < 6; run++) {
  const C = mk(), cl = C.classes[4], lab = cl.subjects.find(x => x.code === 'LAB'), allow = new Set(lab.allow);
  const t0 = Date.now(), r = E.generateSync(C);
  const g = r.grid[cl.id], where = g.map((c, s) => c && c.s === lab.id ? s : -1).filter(s => s >= 0);
  const inside = where.every(s => allow.has(s)), thuFull = g.slice(THU * P, THU * P + P).every(c => c && c.s === lab.id);
  const adjIssues = r.analysis.issues.filter(i => /back to back|times on/.test(i.text) && /BSc CS 2/.test(i.text) && /Programming Lab|LI|CTB|Lab Instructor|Computer/.test(i.text));
  ok(`run ${run + 1}: lab only in allowed slots, whole Thursday, no clashes`, inside && thuFull && where.length === 12 && r.analysis.errors === 0, `errors ${r.analysis.errors}, ${Date.now() - t0}ms, other warnings ${r.analysis.issues.length}`);
}
// validation
let C = mk(); C.classes[4].subjects.find(x => x.code === 'LAB').allow = [0, 1, 2];
ok('too few allowed slots is an error', E.validate(C).errors.some(e => /only 3 are allowed/.test(e)));
C = mk(); const c4 = C.classes[4]; c4.subjects.find(x => x.code === 'LAB').allow = Array.from({ length: 8 }, (_, p) => 40 + p).concat([0, 1, 2, 3]); c4.subjects.find(x => x.code === 'DS').allow = [40, 41, 42, 43, 44, 45, 46, 47];
ok('overlapping rules between subjects is an error', E.validate(C).errors.some(e => /overlap/.test(e)));
C = mk(); C.classes[4].subjects.find(x => x.code === 'LAB').allow = []; ok('empty rule means any time', E.validate(C).errors.length === 0);
// analyse flags manual placement outside the rule
C = mk(); const res = E.generateSync(C); const row = res.grid[C.classes[4].id], lab = C.classes[4].subjects.find(x => x.code === 'LAB');
const a = row.findIndex((c, s) => s < 40 && s > 3 && c.s !== lab.id), b = 40; const tmp = row[a]; row[a] = row[b]; row[b] = tmp;
ok('manual edit outside the rule is reported', E.analyse(C, res.grid).issues.some(i => i.sev === 'error' && /outside the days and periods/.test(i.text)));
process.exit(fails ? 1 : 0);
