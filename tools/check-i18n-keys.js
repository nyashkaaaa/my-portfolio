#!/usr/bin/env node
// NFR-07 test: compares the keys of all i18n/*.json files and checks that every key used in the
// HTML and JS exists. Also checks that every text in content/*.json has all languages.
// No dependencies. Run from the repository root:  node tools/check-i18n-keys.js
// Exit code 0 = no errors, 1 = errors found. Warnings do not fail the check.

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const I18N_DIR = path.join(ROOT, 'i18n');
const CONTENT_DIR = path.join(ROOT, 'content');
const JS_DIR = path.join(ROOT, 'js');
const REFERENCE = 'en';

const errors = [];
const warnings = [];

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    errors.push(`${path.relative(ROOT, file)}: invalid JSON (${error.message})`);
    return null;
  }
}

function listFiles(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(ext))
    .map((name) => path.join(dir, name));
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

// ---------- 1. Same keys in every dictionary ----------
const dictionaries = {};
for (const file of listFiles(I18N_DIR, '.json')) {
  const code = path.basename(file, '.json');
  const data = readJson(file);
  if (data) dictionaries[code] = data;
}

const codes = Object.keys(dictionaries).sort();
if (!dictionaries[REFERENCE]) {
  console.error(`Missing reference dictionary i18n/${REFERENCE}.json`);
  process.exit(1);
}

const referenceKeys = new Set(Object.keys(dictionaries[REFERENCE]));

for (const code of codes) {
  const dict = dictionaries[code];
  const keys = new Set(Object.keys(dict));
  for (const key of referenceKeys) {
    if (!keys.has(key)) errors.push(`i18n/${code}.json: missing key "${key}"`);
  }
  for (const key of keys) {
    if (!referenceKeys.has(key)) errors.push(`i18n/${code}.json: extra key "${key}" (not in ${REFERENCE}.json)`);
    const value = dict[key];
    if (typeof value !== 'string') errors.push(`i18n/${code}.json: "${key}" is not a string`);
    else if (!value.trim()) errors.push(`i18n/${code}.json: "${key}" is empty`);
    else if (/[—]/.test(value)) warnings.push(`i18n/${code}.json: "${key}" contains an em dash`);
  }
}

// ---------- 2. Keys used in HTML and JS exist ----------
const namespaces = new Set([...referenceKeys].map((key) => key.split('.')[0]));
const used = new Map(); // key -> first place it is used

function use(key, where) {
  if (!used.has(key)) used.set(key, where);
}

const KEY_PATTERN = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+$/;
const FILE_PATTERN = /\.(html|js|json|css|webp|png|jpg|mp4|mp3|pdf|woff2|md)$/;
const htmlFiles = listFiles(ROOT, '.html');
const pages = new Set();

for (const file of htmlFiles) {
  const name = path.basename(file);
  const html = fs.readFileSync(file, 'utf8');

  const page = html.match(/<body[^>]*\sdata-page="([^"]+)"/);
  if (page) pages.add(page[1]);
  else warnings.push(`${name}: <body> has no data-page attribute`);

  if (/\sstyle="/i.test(html)) errors.push(`${name}: inline style attribute found`);

  for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) use(match[1], name);
  for (const match of html.matchAll(/data-(?:label|thumbs)-key="([^"]+)"/g)) use(match[1], name);
  for (const match of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    match[1].split(';').forEach((pair) => {
      const key = pair.split(':')[1];
      if (key) use(key.trim(), name);
    });
  }

  // Fallback English text in the HTML should match en.json (shown when JS or JSON fails).
  for (const match of html.matchAll(/<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>([^<]*)<\/\1>/g)) {
    const key = match[2];
    const text = decodeEntities(match[3]).replace(/\s+/g, ' ').trim();
    const expected = dictionaries[REFERENCE][key];
    if (text && typeof expected === 'string' && text !== expected) {
      warnings.push(`${name}: fallback text for "${key}" differs from ${REFERENCE}.json`);
    }
  }
}

for (const file of listFiles(JS_DIR, '.js')) {
  const name = `js/${path.basename(file)}`;
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/(['"`])([^'"`\s$]+?)\1/g)) {
    let value = match[2];
    // 'aria-label:player.label' style pairs
    if (value.includes(':')) value = value.split(':').pop();
    if (KEY_PATTERN.test(value) && !FILE_PATTERN.test(value) && namespaces.has(value.split('.')[0])) use(value, name);
  }
}

// Keys built at run time
for (const page of pages) {
  use(`meta.${page}.title`, 'i18n.js (page title)');
  use(`meta.${page}.description`, 'i18n.js (page description)');
}
for (const code of codes) {
  ['short', 'name', 'native'].forEach((part) => use(`lang.${code}.${part}`, 'layout.js (language buttons)'));
  use(`welcome.hello.${code}`, 'welcome.js (greeting)');
}

for (const [key, where] of used) {
  if (!referenceKeys.has(key)) errors.push(`${where}: uses key "${key}" that is not in ${REFERENCE}.json`);
}
for (const key of referenceKeys) {
  if (!used.has(key)) warnings.push(`i18n/${REFERENCE}.json: key "${key}" is not used anywhere`);
}

// ---------- 3. Content files have every language ----------
function isLocalized(value) {
  return value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).some((k) => codes.includes(k));
}

function checkContent(value, where) {
  if (Array.isArray(value)) {
    value.forEach((item, i) => checkContent(item, `${where}[${i}]`));
  } else if (isLocalized(value)) {
    for (const code of codes) {
      if (typeof value[code] !== 'string' || !value[code].trim()) errors.push(`${where}: missing "${code}" text`);
    }
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (key !== '_comment') checkContent(child, `${where}.${key}`);
    }
  }
}

for (const file of listFiles(CONTENT_DIR, '.json')) {
  const data = readJson(file);
  const name = `content/${path.basename(file)}`;
  if (!data) continue;
  if (!Array.isArray(data.items)) errors.push(`${name}: needs an "items" array`);
  checkContent(data, name);
}

// ---------- Report ----------
console.log(`Languages: ${codes.join(', ')} | keys in ${REFERENCE}.json: ${referenceKeys.size} | keys used: ${used.size}`);
warnings.forEach((line) => console.log(`warning  ${line}`));
errors.forEach((line) => console.log(`ERROR    ${line}`));

if (errors.length) {
  console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}
console.log(`\nOK: all ${codes.length} dictionaries have the same keys. ${warnings.length} warning(s).`);
