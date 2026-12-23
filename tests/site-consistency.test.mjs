import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('reader uses the shared script-version label', () => {
  assert.ok(read("script/index.html").includes("Script version v2.1.1"));
});

test('GitHub navigation opens this title repository', () => {
  for (const file of ["index.html","script/index.html","audit-ghs/index.html","audit-on-cross-channel/index.html"]) {
    const text = read(file);
    assert.ok(text.includes('href="https://github.com/MAO-TLs/cross-channel">GitHub</a>'), file);
    assert.ok(!text.includes('href="https://github.com/MAO-TLs">GitHub</a>'), file);
  }
});

test('release metadata links to the existing installation section', () => {
  const home = read("index.html");
  assert.ok(home.includes('href="#install">Installation instructions</a>'));
  assert.ok(home.includes('id="install"'));
  assert.ok(home.includes('Patch version'));
});

test('GHS audit and monograph retain distinct navigation and routes', () => {
  const home = read('index.html');
  assert.ok(home.includes('<summary>Audit</summary>') && home.includes('>George Henry Shaft</a>'));
  assert.ok(home.includes('>On Cross Channel</a>'));
  assert.ok(home.includes('audit-ghs/'));
  assert.ok(home.includes('audit-on-cross-channel/'));
  assert.ok(read('assets/script-reader.js').includes('audit.href = "../audit-ghs/"'));
});


test('release navigation stacks above the hero so Audit links receive clicks', () => {
  const css = read('assets/site.css');
  const layer = selector => Number(css.split(selector + ' {')[1].split('}')[0].match(/z-index:\s*(\d+)/)[1]);
  assert.ok(layer('.hero > .nav') > layer('.hero-grid'));
});

