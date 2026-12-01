#!/usr/bin/env node
// Turns each app's real adaptive launcher icon (brand colour + vector foreground from the Android project)
// into an SVG for the portfolio: prototype/icons/<module>.svg, cropped to the 72dp safe zone like a launcher shows it.
//   node tools/make-icons.mjs
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const SRC = path.join(os.homedir(), 'Documents/android-utility-portfolio/apps');
const OUT = path.resolve(import.meta.dirname, '..', 'prototype', 'icons');
const MODULES = ['calculator-hub', 'life-organizer', 'time-tools', 'phone-toolkit', 'file-master', 'home-assistant'];
fs.mkdirSync(OUT, { recursive: true });
for (const m of MODULES) {
  const res = path.join(SRC, m, 'src/main/res');
  const brand = fs.readFileSync(path.join(res, 'values/colors.xml'), 'utf8').match(/name="brand">([^<]+)</)[1];
  const xml = fs.readFileSync(path.join(res, 'drawable/ic_launcher_foreground.xml'), 'utf8');
  const paths = [...xml.matchAll(/<path\b([^>]*)\/>/g)].map(([, a]) => {
    const fill = a.match(/android:fillColor="([^"]+)"/)[1], d = a.match(/android:pathData="([^"]+)"/)[1];
    return `<path fill="${fill}" d="${d}"/>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72" width="72" height="72"><rect x="0" y="0" width="108" height="108" fill="${brand}"/>${paths.join('')}</svg>\n`;
  fs.writeFileSync(path.join(OUT, `${m}.svg`), svg);
  console.log(m, brand, paths.length, 'paths');
}
