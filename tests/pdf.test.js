// Runs the real PDF drawing code against a recording stand-in for jsPDF (the real library cannot be downloaded here).
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'public');
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; const f = path.join(root, u === '/' ? 'index.html' : u); fs.existsSync(f) ? (r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.png') ? 'image/png' : 'text/html' }), r.end(fs.readFileSync(f))) : (r.writeHead(404), r.end()); }).listen(0);
const stub = `(function(){ window.__docs=[]; function J(o){ const f=o.format==='a3'?[420,297]:[297,210]; const [a,b]=o.orientation==='portrait'?[Math.min(...f),Math.max(...f)]:[Math.max(...f),Math.min(...f)]; const d=this; d.W=a;d.H=b;d.ops=[];d.pages=1;d.size=10; window.__docs.push(d);
 d.internal={pageSize:{getWidth:()=>a,getHeight:()=>b}}; d.setFont=()=>d; d.setFontSize=s=>{d.size=s;return d}; d.setTextColor=()=>d; d.setDrawColor=()=>d; d.setLineWidth=()=>d;
 d.setFillColor=(...c)=>{d.fill=c.join(',');return d}; d.getTextWidth=t=>String(t).length*d.size*0.19;
 d.text=(t,x,y,o)=>{d.ops.push({k:'text',t,x,y,pg:d.pages});}; d.rect=(x,y,w,h,m)=>{d.ops.push({k:'rect',x,y,w,h,m,fill:d.fill,pg:d.pages});}; d.line=(x1,y1,x2,y2)=>{d.ops.push({k:'line',x1,y1,x2,y2,pg:d.pages});};
 d.addImage=()=>{}; d.addPage=()=>{d.pages++}; d.output=()=>new Blob(['x']); }
 window.jspdf={jsPDF:J}; })();`;
let fails = 0; const ok = (n, c, x) => { console.log((c ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1400, height: 900 } }); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await pg.addInitScript(stub);
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/');
  await pg.click('[data-act=sample]'); await pg.waitForSelector('[data-act=step][data-id=generate]');
  await pg.click('[data-act=step][data-id=generate]'); await pg.click('[data-act=generate]'); await pg.waitForSelector('text=Last timetable', { timeout: 60000 });
  await pg.click('[data-act=step][data-id=print]');
  // on-screen: structure like the sample (days grouped, break columns), colours by staff
  await pg.click('[data-act=tab][data-id=whole]');
  const st = await pg.evaluate(() => ({ ttl: document.querySelector('.mt .ttl').textContent, dayc: document.querySelectorAll('.mt .dayc').length, bk: [...document.querySelectorAll('.mt .bkc')].map(e => e.textContent), rows: document.querySelectorAll('.mt tbody tr').length }));
  ok('whole table grouped by day with break columns', st.dayc === 6 && st.rows === 30 && st.bk.join() === 'Breakfast,Lunch Break', JSON.stringify(st));
  ok('title row has college name', /Sample College \(demo\) timetable/.test(st.ttl), st.ttl);
  const byCode = await pg.evaluate(() => { const m = {}; document.querySelectorAll('.mt td[style]').forEach(td => { const c = td.querySelector('i').textContent, st = td.getAttribute('style'); (m[c] = m[c] || new Set()).add(st); }); return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, [...v]])); });
  const codes = Object.keys(byCode), styles = codes.map(c => byCode[c][0]);
  ok('each staff has one colour, no two staffs share', codes.every(c => byCode[c].length === 1) && new Set(styles).size === codes.length, codes.length + ' staffs');
  await pg.click('[data-act=tab][data-id=classes]');
  const cell = await pg.$eval('.st td[style] span', e => e.textContent); ok('class sheet shows staff code', /^[A-Z]{1,4}$/.test(cell), cell);
  await pg.click('[data-act=tab][data-id=whole]');
  await pg.click('[data-act=pdf][data-k=master]'); await pg.waitForTimeout(500);
  const m = await pg.evaluate(() => { const d = __docs[0]; return { W: d.W, H: d.H, pages: d.pages, ops: d.ops }; });
  require('fs').writeFileSync('/tmp/master_ops.json', JSON.stringify(m));
  ok('whole PDF is A3 landscape on one page', m.W === 420 && m.H === 297 && m.pages === 1, m.W + 'x' + m.H + ' pages ' + m.pages);
  const out = m.ops.filter(o => (o.k === 'rect' && (o.x < 0 || o.y < 0 || o.x + o.w > m.W + .01 || o.y + o.h > m.H + .01)) || (o.k === 'text' && (o.x < 0 || o.y < 0 || o.x > m.W || o.y > m.H)));
  ok('everything inside the page', out.length === 0, out.length + ' outside');
  const maxY = Math.max(...m.ops.filter(o => o.k === 'text').map(o => o.y)); ok('content fills down the page', maxY > m.H - 25, 'lowest text at ' + maxY.toFixed(0) + ' of ' + m.H);
  const fills = m.ops.filter(o => o.k === 'rect' && o.m === 'F' && /^\d+,\d+,\d+$/.test(o.fill)); const cellFills = new Set(fills.filter(o => o.w > 10 && o.h > 5).map(o => o.fill));
  ok('PDF cells carry one colour per staff', cellFills.size >= codes.length, cellFills.size + ' distinct fills vs ' + codes.length + ' staffs');
  const texts = m.ops.filter(o => o.k === 'text').map(o => o.t);
  ok('title, breaks, class names, legend present', texts.some(t => /Sample College \(demo\) timetable/.test(t)) && texts.includes('Breakfast') && texts.includes('Lunch Break') && texts.includes('BCom 1') && texts.includes('Staffs') && texts.includes('Subjects'));
  // class + teacher PDFs
  await pg.click('[data-act=tab][data-id=classes]'); await pg.click('[data-act=pdf][data-k=class]'); await pg.waitForTimeout(300);
  const c = await pg.evaluate(() => { const d = __docs[__docs.length - 1]; return { fills: d.ops.filter(o => o.k === 'rect' && o.m === 'F' && /^\d+,\d+,\d+$/.test(o.fill)).length, legend: d.ops.some(o => o.k === 'rect' && o.m === 'FD'), codes: d.ops.filter(o => o.k === 'text' && /^[A-Z]{2,3}$/.test(o.t)).length, bottom: Math.round(Math.max(...d.ops.filter(o => o.k === 'text').map(o => o.y))), H: d.H }; });
  ok('class PDF coloured, with staff codes, legend and filled page', c.fills > 20 && c.legend && c.codes > 20 && c.bottom > c.H - 14, JSON.stringify(c));
  await pg.click('[data-act=tab][data-id=teachers]'); await pg.selectOption('select[data-ui=tch]', {index: 3}); await pg.click('[data-act=pdf][data-k=teacher]'); await pg.waitForTimeout(300);
  const t = await pg.evaluate(() => { const d = __docs[__docs.length - 1]; return d.ops.filter(o => o.k === 'rect' && o.m === 'F' && /^\d+,\d+,\d+$/.test(o.fill)).length; });
  const tt = await pg.evaluate(() => { const d = __docs[__docs.length-1]; return {n: d.ops.filter(o=>o.k==='text'&&o.t==='Leave').length, per: d.ops.filter(o=>o.k==='text').length}; }); ok('teacher PDF coloured', t > 5, t + ' fills ' + JSON.stringify(tt));
  console.log('page errors:', errs); ok('no page errors', !errs.length); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})();
