const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'public');
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]); fs.existsSync(f) ? (r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.png') ? 'image/png' : 'text/html' }), r.end(fs.readFileSync(f))) : (r.writeHead(404), r.end()); }).listen(0);
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1400, height: 900 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/#');
  await pg.click('[data-act=sample]'); await pg.waitForSelector('[data-act=step][data-id=generate]');
  await pg.click('[data-act=step][data-id=generate]'); await pg.click('[data-act=generate]');
  await pg.waitForSelector('text=Last timetable', { timeout: 60000 });
  await pg.click('[data-act=step][data-id=print]');
  await pg.click('[data-act=editMode]');
  const cells = await pg.$$('td[data-act=cell]'); console.log('editable cells', cells.length);
  await pg.click('td[data-act=cell][data-s="3"]');
  console.log('panel shown:', await pg.isVisible('text=Apply'));
  const before = await pg.evaluate(() => JSON.stringify(window.__tt ? 1 : 0));
  // pick the empty period
  await pg.selectOption('select[data-ui=edSubSel]', '-'); await pg.click('[data-act=cellApply]');
  const empty = await pg.$eval('td[data-act=cell][data-s="3"]', e => e.textContent.trim());
  console.log('cell emptied:', empty === '');
  // reassign: choose a subject, apply
  const opts = await pg.$$eval('select[data-ui=edSubSel] option', o => o.map(x => x.value)); 
  await pg.selectOption('select[data-ui=edSubSel]', opts[1]); await pg.click('[data-act=cellApply]');
  const filled = await pg.$eval('td[data-act=cell][data-s="3"]', e => e.textContent.trim());
  console.log('cell filled:', filled.length > 0, filled);
  // swap with slot 10
  const a = await pg.$eval('td[data-act=cell][data-s="10"]', e => e.textContent.trim());
  await pg.click('[data-act=cellSwap]'); await pg.click('td[data-act=cell][data-s="10"]');
  const a2 = await pg.$eval('td[data-act=cell][data-s="3"]', e => e.textContent.trim());
  console.log('swap ok:', a === a2);
  // classes tab editing
  await pg.click('[data-act=tab][data-id=classes]'); await pg.click('.st td[data-act=cell]');
  console.log('class sheet editable:', await pg.isVisible('text=Apply'));
  // teachers tab read-only
  await pg.click('[data-act=tab][data-id=teachers]'); console.log('teacher tab cells editable:', (await pg.$$('.st td[data-act=cell]')).length);
  await pg.screenshot({ path: '/tmp/edit.png' });
  await pg.click('[data-act=tab][data-id=whole]'); await pg.click('td[data-act=cell][data-s="5"]'); await pg.screenshot({ path: '/tmp/edit2.png' });
  console.log('errors:', errs); await b.close(); srv.close();
})();
