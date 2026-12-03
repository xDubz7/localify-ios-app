'use strict';
/*
 * Stages the Localify web player into ./www for the Capacitor app shell.
 *
 * The player files are vendored in ./app-src (copied from the live web
 * build in ~/workspace/localify-pages). version.txt ships alongside the
 * player and names the same BUILD, so the player's self-update check —
 * a relative fetch of version.txt — compares the bundle against itself
 * and never offers an "update" the app cannot take. The app updates by
 * shipping a new build, not by reloading the page.
 */
const fsp = require('node:fs/promises');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'app-src');
const OUT = path.join(ROOT, 'www');
const FILES = ['index.html', 'version.txt', 'icon.svg', 'manifest.webmanifest'];

(async () => {
  await fsp.rm(OUT, { recursive: true, force: true });
  await fsp.mkdir(OUT, { recursive: true });
  for (const file of FILES) {
    await fsp.copyFile(path.join(SRC, file), path.join(OUT, file));
  }
  console.log(`Staged player (${FILES.length} files) into www.`);
})().catch((e) => { console.error(e); process.exit(1); });
