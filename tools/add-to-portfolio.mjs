#!/usr/bin/env node
// Adds the Android Utilities card (one card, six apps), its viewer entries and six rows in the
// "Android apps" section to a portfolio index.html. Idempotent; works on either section format.
//   node tools/add-to-portfolio.mjs <in.html> <out.html> <sizes.json>
// sizes.json: { "<module>": <bytes> } for the six debug APKs uploaded to the Portfolio release.
import fs from 'node:fs';

const [IN, OUT, SIZES] = process.argv.slice(2);
let html = fs.readFileSync(IN, 'utf8');
const sizes = JSON.parse(fs.readFileSync(SIZES, 'utf8'));
const REL = 'https://github.com/tgopinath/Portfolio/releases/download/android-utilities-v1.0.0/';
const mb = b => (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB';
const KEY = 'androidutils';

const APPS = [
  ['calculator-hub', 'calculatorhub', 'Calculator Hub', 'EMI, GST, salary, age, unit and currency calculators.'],
  ['life-organizer', 'lifeorganizer', 'Life Organizer', 'Notes, to-dos, habits, reminders, QR codes and a document scanner.'],
  ['time-tools', 'timetools', 'Time Tools', 'Alarms, timers, Pomodoro, a world clock, birthdays and a calendar.'],
  ['phone-toolkit', 'phonetoolkit', 'Phone Toolkit', 'Speed test, Wi-Fi, battery, storage, screen time and sensors.'],
  ['file-master', 'filemaster', 'File Master', 'PDF merge and split, photo to PDF, image compression, ZIP and OCR.'],
  ['home-assistant', 'homedaily', 'Home & Daily', 'Water and medicine reminders, a recipe scaler and home inventory.'],
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ANDROID = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22a11.5 11.5 0 0 0-9.84 0L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>';
const GET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 15.6 7.4 11l1.4-1.4 2.2 2.2V4h2v7.8l2.2-2.2 1.4 1.4zM5 20v-2h14v2z"/></svg>';
const must = (ok, what) => { if (!ok) { console.error('could not place:', what); process.exit(1) } };

// 1. Card colour + icon-grid thumbnail styles (one line after the other .thumb.wmt colours)
if (!html.includes('.thumb.wmt.androidutils')) {
  const css = `.thumb.wmt.androidutils{--base:#9db7d4}.wmt .au-grid{position:absolute;inset:0;z-index:1;display:grid;grid-template-columns:repeat(3,auto);place-content:center;gap:clamp(10px,3.2cqi,30px) clamp(18px,6cqi,56px)}.wmt .au-grid figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:clamp(4px,1.2cqi,10px)}.wmt .au-grid img{width:clamp(36px,12cqi,96px);height:auto;border-radius:22%;box-shadow:0 16px 30px -14px #000000c8;transition:transform .6s cubic-bezier(.2,.7,.2,1)}.wmt .au-grid figcaption{font-size:clamp(9px,1.6cqi,13px);line-height:1.2;font-weight:700;color:#172033;background:#ffffffe0;padding:2px 8px;border-radius:999px;white-space:nowrap}.card:hover .wmt .au-grid img,.ptile:hover .wmt .au-grid img{transform:translateY(-3px)}\n`;
  const m = html.match(/\.thumb\.wmt\.screenbreak\{[^\n]*\n/);
  must(m, 'css'); html = html.replace(m[0], m[0] + css);
}

// 2. The card, last in #side-projects (the page sorts side projects A to Z itself)
if (!html.includes(`data-project="${KEY}"`)) {
  const fig = APPS.map(([m, , n]) => `<figure><img src="prototypes/android-utilities/icons/${m}.svg" alt="" width="72" height="72" loading="lazy" decoding="async"><figcaption>${esc(n)}</figcaption></figure>`).join('');
  const dl = APPS.map(([m, , n], i) => i === 0
    ? `<a class="apk-dl" href="${REL}${m}.apk" download="${m}.apk">${ANDROID}<span><b>Download for Android · ${esc(n)}</b><small>APK · ${mb(sizes[m])} · Android 8.0 or later</small></span></a>`
    : `<a class="apk-dl" href="${REL}${m}.apk" download="${m}.apk">${ANDROID}<span><b>${esc(n)}</b><small>APK · ${mb(sizes[m])}</small></span></a>`).join('');
  const card = `  <article class="card wide" data-project="${KEY}">
    <div class="thumb wmt ${KEY}"><div class="au-grid" aria-hidden="true">${fig}</div></div>
    <div class="wide-body">
      <h3>Android Utilities</h3>
      <p>Six native Android apps with 85 everyday tools between them, built on one shared foundation. Calculator Hub has EMI, GST, salary, age, unit and currency calculators; Life Organizer has notes, to-dos, habits, reminders, QR codes, a document scanner and voice notes; Time Tools has alarms, timers, Pomodoro, a world clock, birthdays and a calendar; Phone Toolkit has a speed test, a Wi-Fi analyser, battery, storage, screen time, sensors and a flashlight; File Master merges and splits PDFs, turns photos into PDFs, compresses images, manages files and ZIPs, and reads text from photos and speech; Home &amp; Daily has water and medicine reminders, a recipe scaler, a home inventory, laundry timers, parking and warranties. Every app shares one shell (onboarding, a searchable dashboard, favourites, history and settings) and one design system with light and dark themes that meets WCAG AA contrast. Tools say when a figure is an estimate and ask for a permission only when they need it. 283 unit and UI tests pass and lint is clean; Calculator Hub has been checked on the Android emulator, and the other five have not yet been run on a phone.</p>
      <ul class="wide-facts">
        <li><b>Role</b>Product design and native Android build</li>
        <li><b>Stack</b>Kotlin, Jetpack Compose with Material 3, Hilt, Room, DataStore, WorkManager; eight shared modules</li>
        <li><b>Status</b>Debug builds (v1.0.0); Calculator Hub checked on the emulator, the other five not yet run on a device</li>
      </ul>
      <div class="get-app">${dl}<span class="apk-note">Six separate apps. These are debug builds that show Google’s test ads, and Android asks you to allow installs from your browser the first time.</span></div>
      <div class="tags"><span class="tag">Android App</span><span class="tag">Kotlin</span><span class="tag">Jetpack Compose</span><span class="tag">Utilities</span><span class="tag">AI Assisted</span><span class="tag live">Download</span><a class="round-arrow case-open" href="#" data-project="${KEY}" aria-label="Open Android Utilities screens">Open the project</a></div>
    </div>
  </article>
`;
  const m = html.match(/\n  <\/div>\n<\/section>\n<!-- android-apps:start/);
  must(m, 'card'); html = html.replace(m[0], '\n' + card + m[0].slice(1));
}

// 3. Viewer entries
const DATA = `${KEY}:["Android Utilities","Six native Android utility apps with 85 tools on one shared Kotlin and Jetpack Compose foundation: Calculator Hub, Life Organizer, Time Tools, Phone Toolkit, File Master and Home & Daily, designed and built with AI-assisted coding."],`;
if (!html.includes(DATA)) { must(html.includes('const data={'), 'data'); html = html.replace('const data={', () => 'const data={' + DATA) }
if (!html.includes(`\n${KEY}:{title:`)) {
  const PROTO = `${KEY}:{title:"Android Utilities",text:"Six native Android apps on one shared foundation of eight Kotlin modules: Calculator Hub, Life Organizer, Time Tools, Phone Toolkit, File Master and Home & Daily, with 85 tools between them. Each page lists an app’s tools, how far it has been checked and its download. There are no phone screenshots yet: only Calculator Hub has been run, on the Android emulator.",views:[["Apps","prototypes/android-utilities/apps.html"]]},\n`;
  must(html.includes('const protos={\n'), 'protos'); html = html.replace('const protos={\n', () => 'const protos={\n' + PROTO);
}

// 4. Android apps section: six rows, A to Z, in whichever format the file uses
const sec = html.match(/<!-- android-apps:start[\s\S]*?<!-- android-apps:end -->/);
if (sec && !sec[0].includes('data-key="calculatorhub"')) {
  let s = sec[0];
  const fresh = s.includes('class="aa-icon"');
  const row = ([m, k, n, line]) => fresh
    ? `    <li class="aa-app" data-key="${k}" data-tags="tools m3" data-bytes="${sizes[m]}">
      <img class="aa-icon" src="assets/android-icons/${k}.webp" alt="" width="64" height="64" loading="lazy" decoding="async">
      <div class="aa-body"><h3 class="aa-name">${esc(n)}</h3><p class="aa-line">${esc(line)}</p><p class="aa-meta"><span>Tools</span><span>${mb(sizes[m])}</span><span>Material 3</span></p><p class="aa-chips"><a class="aa-part" href="project.html?p=${KEY}">Part of Android Utilities</a></p></div>
      <a class="aa-dl" href="${REL}${m}.apk" download="${m}.apk" aria-label="Download ${esc(n)} APK, ${mb(sizes[m])}">${GET}<span>Install</span></a>
    </li>`
    : `    <li class="aa-app" data-key="${k}" data-tags="tools m3" data-bytes="${sizes[m]}">
      <img src="assets/android-icons/${k}.webp" alt="" width="56" height="56" loading="lazy" decoding="async">
      <div class="aa-body"><h3 class="aa-name">${esc(n)}</h3><p>${esc(line)}</p><p class="aa-notes"><a class="aa-part" href="project.html?p=${KEY}">Part of Android Utilities</a><span>Material 3 look</span></p></div>
      <a class="aa-dl" href="${REL}${m}.apk" download="${m}.apk" aria-label="Download ${esc(n)} APK, ${mb(sizes[m])}">${ANDROID}<span><b>Download APK</b><small>${mb(sizes[m])}</small></span></a>
    </li>`;
  // existing rows in the "All apps" list, with their names
  const listStart = s.indexOf('<ul class="aa-list"');
  const head = s.slice(0, listStart), body = s.slice(listStart);
  const items = [...body.matchAll(/    <li class="aa-app"[\s\S]*?\n    <\/li>/g)].map(x => ({ text: x[0], name: (x[0].match(/<h3 class="aa-name">(?:<a[^>]*>)?([^<]+)/) || [])[1].replace(/&amp;/g, '&') }));
  must(items.length, 'android rows');
  const all = items.concat(APPS.map(a => ({ text: row(a), name: a[2] }))).sort((x, y) => x.name.localeCompare(y.name, 'en', { sensitivity: 'base' }));
  const first = body.indexOf(items[0].text), last = body.indexOf(items[items.length - 1].text) + items[items.length - 1].text.length;
  let nb = body.slice(0, first) + all.map(i => i.text).join('\n') + body.slice(last);
  // counts: All and Tools go up by six
  let nh = head.replace(/(data-f=""[^>]*>[\s\S]*?<i>)(\d+)(<\/i>)/, (_, a, n, b) => a + (+n + 6) + b)
               .replace(/(data-f="tools"[^>]*>[\s\S]*?<i>)(\d+)(<\/i>)/, (_, a, n, b) => a + (+n + 6) + b)
               .replace(/(<b id="aa-total">)(\d+)(<\/b>)/, (_, a, n, b) => a + (+n + 6) + b);
  html = html.replace(sec[0], () => nh + nb);
}

fs.writeFileSync(OUT, html);
console.error('ok', IN, '->', OUT);
