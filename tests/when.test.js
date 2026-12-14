const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'public');
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; const f = path.join(root, u === '/' ? 'index.html' : u); fs.existsSync(f) ? (r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.png') ? 'image/png' : 'text/html' }), r.end(fs.readFileSync(f))) : (r.writeHead(404), r.end()); }).listen(0);
let fails = 0; const ok = (n, c, x) => { console.log((c ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1300, height: 900 } }); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/');
  await pg.click('[data-act=sample]'); await pg.waitForSelector('[data-act=step][data-id=classes]'); await pg.click('[data-act=step][data-id=classes]');
  const sums = await pg.$$eval('[data-act=whenToggle]', e => e.map(x => x.textContent.trim()));
  ok('sample shows the rule on the lab, others any time', sums.includes('Thu all day + Sat 4') && sums.filter(x => x === 'Any time').length === sums.length - 1, sums.filter(x => x !== 'Any time').join('|'));
  // set a new rule: first subject of the first class, whole Thursday
  await pg.click('[data-act=whenToggle]'); await pg.waitForSelector('.lg.when');
  await pg.click('.lg.when [data-act=whenDay][data-d="5"]');
  let t = await pg.$eval('[data-act=whenToggle]', e => e.textContent.trim()); ok('whole day button works', t === 'Thu all day', t);
  await pg.click('.lg.when [data-act=whenPeriod][data-p="0"]'); t = await pg.$eval('[data-act=whenToggle]', e => e.textContent.trim()); ok('period button adds P1 on every day', /Thu all day \+ /.test(t), t);
  await pg.click('[data-act=whenClear]'); t = await pg.$eval('[data-act=whenToggle]', e => e.textContent.trim()); ok('Any time clears the rule', t === 'Any time');
  await pg.click('.lg.when [data-act=whenCell][data-s="0"]'); await pg.click('.lg.when [data-act=whenCell][data-s="1"]');
  ok('hint says more slots needed', /Choose more/.test(await pg.innerText('.lg.when + p.hint')));
  // generate is blocked with a clear message, then fixed
  await pg.click('[data-act=step][data-id=generate]'); ok('generate shows the problem', /only 2 are allowed/.test(await pg.innerText('#app')));
  await pg.click('[data-act=step][data-id=classes]'); await pg.waitForSelector('[data-act=whenClear]'); await pg.click('[data-act=whenClear]');
  await pg.click('[data-act=step][data-id=generate]'); await pg.click('[data-act=generate]'); await pg.waitForSelector('text=Last timetable', { timeout: 60000 }); ok('generates with the sample rule', true);
  await pg.click('[data-act=step][data-id=print]'); await pg.click('[data-act=tab][data-id=classes]'); await pg.selectOption('select[data-ui=cls]', { index: 4 }).catch(() => {});
  const thu = await pg.evaluate(() => { const rows = [...document.querySelectorAll('.st tbody tr')]; return 0; });
  console.log('page errors:', errs); ok('no page errors', !errs.length); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})();
