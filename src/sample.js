/* Sample college used for the demo button and for engine tests. Names are invented examples. Each class has its own subject list. */
function makeSample() {
  const E = (typeof Engine !== 'undefined') ? Engine : require('./engine.js');
  const breaks = [{ after: 2, type: 'Breakfast', label: 'Breakfast', min: 15 }, { after: 4, type: 'Lunch Break', label: 'Lunch Break', min: 45, lunch: true }];
  const times = E.computeTimes('09:00', 45, breaks);
  let n = 0; const sid = () => 's' + (++n);
  const subj = (name, code, periods) => ({ id: sid(), name, code, periods });
  const cls = (id, name, stream, subjects) => ({ id, name, stream, subjects });
  const classes = [
    cls('k1', 'BCom 1', 'BCom', [subj('Financial Accounting', 'FA', 10), subj('Business Law', 'BL', 8), subj('Economics', 'ECO', 8), subj('English', 'ENG', 8), subj('Statistics', 'STA', 8), subj('Computer Applications', 'CA', 6)]),
    cls('k2', 'BCom 2', 'BCom', [subj('Financial Accounting', 'FA', 10), subj('Business Law', 'BL', 8), subj('Economics', 'ECO', 8), subj('English', 'ENG', 8), subj('Statistics', 'STA', 8), subj('Computer Applications', 'CA', 6)]),
    cls('k3', 'BCom 3', 'BCom', [subj('Financial Accounting', 'FA', 10), subj('Business Law', 'BL', 8), subj('Economics', 'ECO', 8), subj('English', 'ENG', 8), subj('Auditing', 'AUD', 8), subj('Computer Applications', 'CA', 6)]),
    cls('k4', 'BSc CS 1', 'BSc Computer Science', [subj('Data Structures', 'DS', 10), subj('Mathematics', 'MAT', 8), subj('Database Systems', 'DB', 8), subj('English', 'ENG', 6), subj('Programming Lab', 'LAB', 12), subj('Operating Systems', 'OS', 4)]),
    cls('k5', 'BSc CS 2', 'BSc Computer Science', [subj('Data Structures', 'DS', 8), subj('Mathematics', 'MAT', 6), subj('Database Systems', 'DB', 8), subj('English', 'ENG', 6), subj('Programming Lab', 'LAB', 12), subj('Web Technology', 'WEB', 8)])
  ];
  const mk = (id, name, code, role, periods) => ({ id, name, code, role, periods, off: [] });
  const teachers = [
    mk('t1', 'Dr. Principal Example', 'PR', 'Principal', 10),
    mk('t2', 'Accounts Usthad A', 'AA', 'Head of Department', 18), mk('t3', 'Accounts Usthad B', 'AB', 'Usthad', 20),
    mk('t4', 'Law Usthad', 'LW', 'Usthad', 24), mk('t5', 'Economics Usthad', 'EC', 'Usthad', 24),
    mk('t6', 'English Usthad A', 'EA', 'Usthad', 16), mk('t7', 'English Usthad B', 'EB', 'Usthad', 20),
    mk('t8', 'Statistics Usthad', 'ST', 'Usthad', 16), mk('t9', 'Computer Usthad A', 'CTA', 'Head of Department', 22),
    mk('t10', 'Computer Usthad B', 'CTB', 'Usthad', 26), mk('t11', 'Maths Usthad', 'MT', 'Usthad', 14),
    mk('t12', 'Database Usthad', 'DT', 'Usthad', 28), mk('t13', 'Lab Instructor', 'LI', 'Usthad', 12)
  ];
  const who = { FA: ['t2', 't3'], BL: ['t4'], ECO: ['t5'], ENG: ['t6', 't7'], STA: ['t8'], AUD: ['t3', 't2'], CA: ['t9', 't10'], DS: ['t9', 't10'], MAT: ['t11'], DB: ['t12'], LAB: ['t13', 't10'], OS: ['t12'], WEB: ['t10', 't12'] };
  const assign = {};
  classes.forEach(c => c.subjects.forEach(s => { assign[E.aKey(c.id, s.id)] = who[s.code].slice(); }));
  // Leaves: Economics usthad off all Sunday; Law usthad off Monday P1-P4
  teachers[4].off = Array.from({ length: 8 }, (_, p) => 1 * 8 + p);
  teachers[3].off = [2 * 8, 2 * 8 + 1, 2 * 8 + 2, 2 * 8 + 3];
  // Rule demo: BSc CS 2 has its Programming Lab on the whole of Thursday plus Saturday periods 1-4
  classes[4].subjects.find(x => x.code === 'LAB').allow = Array.from({ length: 8 }, (_, p) => 5 * 8 + p).concat([0, 1, 2, 3]).sort((x, y) => x - y);
  return { name: 'Sample College (demo)', periods: { times, breaks, start: '09:00', len: 45 }, classes, teachers, assign, timetable: null };
}
if (typeof module !== 'undefined') module.exports = makeSample;
