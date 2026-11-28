// Builds public/index.html and public/config.js from src/ and environment variables.
// Run by Vercel (node build.js) or locally (node build.js).
const fs = require('fs'), path = require('path');
const src = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const url = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
const key = (process.env.SUPABASE_ANON_KEY || '').trim();
const allowSignup = !/^(0|false|no)$/i.test((process.env.ALLOW_SIGNUP || 'true').trim());
const onVercel = !!process.env.VERCEL;

function fail(m) { console.error('\nBUILD ERROR: ' + m + '\n'); process.exit(1); }
function jwtRole(k) { try { return JSON.parse(Buffer.from(k.split('.')[1], 'base64').toString('utf8')).role; } catch (e) { return null; } }

const configured = !!(url && key);
if (!configured && onVercel) fail('Set SUPABASE_URL and SUPABASE_ANON_KEY in Vercel > Project > Settings > Environment Variables, then redeploy.');
if (configured) {
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.(co|in)$/i.test(url) && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url))
    fail('SUPABASE_URL should look like https://YOUR-PROJECT.supabase.co (got "' + url + '").');
  if (/^sb_secret_/.test(key) || jwtRole(key) === 'service_role')
    fail('SUPABASE_ANON_KEY holds a secret/service_role key. That key bypasses all security. Use the public "anon" (or "publishable") key instead.');
}

fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });
const cfgJs = configured ? 'window.SNEC_CONFIG=' + JSON.stringify({ url, anonKey: key, allowSignup }) + ';\n' : 'window.SNEC_CONFIG=null;\n';
fs.writeFileSync(path.join(__dirname, 'public', 'config.js'), cfgJs);

const logo = fs.readFileSync(path.join(__dirname, 'src', 'logo.png'));
fs.writeFileSync(path.join(__dirname, 'public', 'favicon.png'), logo);

let head = src('head.html').replace(/<meta name="claude:viewport-fit-sides"[^>]*>\s*/, '');
const html = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<link rel="icon" type="image/png" href="/favicon.png">\n' + head +
  '\n</head>\n<body>\n<div class="bg" aria-hidden="true"><i></i><i></i><i></i><i></i></div>\n<div id="app"></div>\n' +
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>\n' +
  (configured ? '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>\n' : '') +
  '<script src="/config.js"></script>\n<script>\n' + src('engine.js') + '\n' + src('sample.js') + '\n' + src('app.js') + '\n</script>\n</body>\n</html>\n';
fs.writeFileSync(path.join(__dirname, 'public', 'index.html'), html);
console.log('Built public/index.html (' + Math.round(html.length / 1024) + ' KB), mode: ' + (configured ? 'Supabase login' : 'no Supabase configured (browser-only)'));
