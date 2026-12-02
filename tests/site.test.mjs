// Site-wide guards. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { ROOT, sourceFiles, sitePages, read, block } from './helpers.mjs';

const MAX_LINES = 300;
const PAGES = ['index.html', 'pricing.html', 'contact.html'];
const DEMO = 'https://groundworksdev.com/hub/demo';
// Words and assets that belong to the WeBuildInWeeks template, not this site.
const LEFTOVERS = ['WeBuildInWeeks', 'We build in', 'webuildinweeks', '934', 'mascot',
  'Book a free call', 'pixel.js', 'hours.js', 'estimate.html'];

const template = read('page-template.html');
const NAV = block(template, '<header class="nav">', '</header>');
const FOOTER = block(template, '<footer class="footer">', '</footer>');

test('no source file exceeds 300 lines', () => {
  for (const file of sourceFiles()) {
    const lines = read(file).split('\n').length;
    assert.ok(lines <= MAX_LINES, `${file} has ${lines} lines`);
  }
});

test('every planned page exists', () => {
  for (const page of PAGES) assert.ok(existsSync(join(ROOT, page)), `${page} missing`);
});

test('template nav links every page and the live demo', () => {
  for (const href of ['pricing.html', 'contact.html', DEMO]) {
    assert.ok(NAV.includes(`href="${href}"`), `nav missing ${href}`);
  }
  assert.ok(NAV.includes('Custom Care'), 'nav missing the logo text');
});

test('every page uses the template nav, footer, favicon and stylesheets', () => {
  for (const page of sitePages()) {
    const html = read(page);
    assert.ok(html.includes(NAV), `${page}: nav differs from page-template.html`);
    assert.ok(html.includes(FOOTER), `${page}: footer differs from page-template.html`);
    assert.ok(html.includes('href="css/base.css"'), `${page}: missing base.css`);
    assert.ok(html.includes('rel="icon" href="img/favicon.svg"'), `${page}: missing favicon`);
  }
});

test('no WeBuildInWeeks leftovers in any source file', () => {
  for (const file of [...sourceFiles(), 'page-template.html'].filter((f) => !f.startsWith('tests/'))) {
    const text = read(file);
    for (const word of LEFTOVERS) assert.ok(!text.includes(word), `${file} contains "${word}"`);
  }
});

test('every local link and asset resolves to a file', () => {
  for (const page of [...sitePages(), 'page-template.html']) {
    const refs = [...read(page).matchAll(/(?:href|src)="([^"#]+)/g)].map((m) => m[1]);
    for (const ref of refs.filter((r) => !/^(https?:|mailto:|tel:)/.test(r))) {
      const base = ref.startsWith('/') ? ROOT : join(ROOT, dirname(page));
      const target = join(base, ref.endsWith('/') ? `${ref}index.html` : ref);
      assert.ok(existsSync(target), `${page}: broken link ${ref}`);
    }
  }
});

test('demo links go to the live demo and every page gives the kiosk PIN hint', () => {
  for (const page of sitePages()) {
    const html = read(page);
    assert.ok(!html.includes('href="/demo'), `${page}: links to a local demo copy`);
    assert.ok(html.includes(`href="${DEMO}"`), `${page}: no link to the live demo`);
    assert.ok(html.includes('4815'), `${page}: missing the PIN 4815 hint`);
  }
});

test('every page has a unique title naming Custom Care Systems', () => {
  const titles = sitePages().map((p) => read(p).match(/<title>([^<]+)<\/title>/)?.[1]);
  for (const t of titles) assert.ok(t?.includes('Custom Care Systems'), `bad title: ${t}`);
  assert.equal(new Set(titles).size, titles.length, 'duplicate page titles');
});

test('homepage has a pricing section with systems starting at $7,500, matching the pricing page', () => {
  const pricing = block(read('index.html'), '<section class="section home-price" id="pricing">', '</section>');
  assert.ok(pricing, 'homepage pricing section missing');
  assert.ok(pricing.includes('$7,500'), 'homepage pricing missing $7,500');
  assert.ok(read('pricing.html').includes('$7,500'), 'pricing page missing $7,500');
  assert.ok(!read('pricing.html').includes('Priced by facility size'), 'pricing page still has no price');
});

test('the How it works page is gone and nothing links to it', () => {
  assert.ok(!existsSync(join(ROOT, 'how-it-works.html')), 'how-it-works.html still exists');
  for (const file of [...sourceFiles(), 'page-template.html'].filter((f) => !f.startsWith('tests/'))) {
    assert.ok(!read(file).includes('how-it-works'), `${file} still references how-it-works`);
  }
});

test('footer Pricing link goes to the pricing section on the homepage', () => {
  assert.ok(FOOTER.includes('<a href="index.html#pricing">Pricing</a>'), 'footer Pricing link wrong');
  assert.ok(!FOOTER.includes('href="pricing.html"'), 'footer still links the pricing page');
});

test('local links are relative so the site works from a sub-folder (GitHub Pages)', () => {
  for (const page of [...sitePages(), 'page-template.html']) {
    const rooted = [...read(page).matchAll(/(?:href|src)="(\/[^/][^"]*)"/g)].map((m) => m[1]);
    assert.deepEqual(rooted, [], `${page}: root-absolute links`);
  }
});
