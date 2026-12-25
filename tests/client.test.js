import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../lib/' + file, import.meta.url), 'utf8');
const bundle = read('client.js');
const template = read('client.template.js');

test('bundle is the template with only the two original artwork payloads substituted', () => {
  let expected = template;
  for (const [name, digest] of Object.entries({
    DARK_B64: '7d7b68647b2c67df148a8a45fb006bf171b312f4bfc1e1702e324a1b98f19c26',
    CREST_B64: 'b80c185715153eb5ad446eec185fea75cb1f39283ea5268815c206c3ad2d7a5f',
  })) {
    const match = bundle.match(new RegExp('var ' + name + ' = "([A-Za-z0-9+/=]+)";'));
    assert.ok(match, name);
    const bytes = Buffer.from(match[1], 'base64');
    assert.ok(bytes.toString('base64') === match[1], name);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest);
    expected = expected.replace('@@' + name + '@@', match[1]);
  }
  assert.ok(bundle === expected, 'client.js drifted from client.template.js');
});

class Element {
  children = [];
  attributes = new Map();
  constructor(tag) { this.tag = tag; }
  appendChild(child) { this.children.push(child); return child; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  removeAttribute(name) { this.attributes.delete(name); }
  hasAttribute(name) { return this.attributes.has(name); }
  nodes() { return [this, ...this.children.flatMap(child => child.nodes())]; }
}

function load(source, readyState = 'complete') {
  const head = new Element('head');
  const body = new Element('body');
  const events = new EventTarget();
  const document = {
    head, body, readyState,
    createElement: tag => new Element(tag),
    getElementById: id => [...head.nodes(), ...body.nodes()].find(node => node.id === id) ?? null,
    addEventListener: events.addEventListener.bind(events),
  };
  const requests = [];
  function recordRequest() { requests.push('network access'); }
  const modules = [];
  const browser = {
    document, fetch: recordRequest, XMLHttpRequest: recordRequest, Image: recordRequest,
    WebSocket: recordRequest, EventSource: recordRequest, navigator: { sendBeacon: recordRequest },
    __ModuleLoader__: { load: row => modules.push(row) },
  };
  browser.window = browser;
  runInNewContext(source, browser);
  assert.equal(modules.length, 1);
  const [row] = modules;
  assert.equal(row.id, 'dsh-client-ui-skin-real-madrid');
  assert.equal(typeof row.factory, 'function');
  assert.equal(head.children.length + body.children.length, 0, 'factory must be lazy');

  function initialize() {
    const client = row.factory(() => assert.fail('unexpected dependency'));
    assert.equal(typeof client.apply, 'function');
    client.apply();
  }
  function ready() {
    document.readyState = 'interactive';
    events.dispatchEvent(new Event('DOMContentLoaded'));
  }
  return { head, body, initialize, ready, requests };
}

for (const [file, source] of Object.entries({ bundle, template })) {
  for (const state of ['loading', 'complete']) {
    test(file + ' initializes once across repeated factory calls when ' + state, () => {
      const { head, body, initialize, ready, requests } = load(source, state);
      initialize();
      initialize();
      if (state === 'loading') {
        assert.equal(head.children.length + body.children.length, 0);
        ready();
      }
      const style = head.children[0];
      const stripes = body.children[0];
      const badge = body.children[1];
      initialize();
      assert.deepEqual(head.children.map(node => node.tag), ['style']);
      assert.deepEqual(body.children.map(node => node.tag), ['div', 'div']);
      assert.equal(head.children[0], style);
      assert.equal(body.children[0], stripes);
      assert.equal(body.children[1], badge);
      assert.deepEqual(stripes.children.map(node => node.tag), ['div', 'div', 'div']);
      assert.equal(body.nodes().length, 6);
      assert.deepEqual(requests, []);
    });
  }
}

const aliases = [
  'bg-base', 'bg-layer-1', 'bg-layer-2', 'bg-layer-3', 'bg-overlay', 'brand-primary',
  'label-primary', 'label-secondary', 'label-tertiary', 'border-l1', 'border-l2',
  'state-business-primary', 'state-success-primary', 'state-warn-primary', 'state-error-primary',
  'interactive-bg-hover', 'interactive-bg-active', 'button-primary-fill', 'button-primary-hover',
  'markdown-code-block', 'markdown-inline-code', 'markdown-tag', 'scrollbar-bg-l1', 'scrollbar-hover-l1',
];
const tokens = [
  ...aliases.map(name => '--dsw-alias-' + name),
  '--dsw-specific-sidebar-fill', '--dsw-specific-sidebar-nav-item-active',
].sort();

test('injected body selectors switch all 26 important tokens per mode without rebooting', () => {
  const { head, body, initialize } = load(bundle);
  initialize();
  const css = head.children[0].textContent;
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  function checkTheme(brand) {
    const dark = body.hasAttribute('data-ds-dark-theme');
    const selector = dark ? 'body[data-ds-dark-theme]' : 'body:not([data-ds-dark-theme])';
    const matching = rules.filter(([, selectors]) => selectors.trim() === selector);
    assert.equal(matching.length, 1);
    const declarations = [...matching[0][2].matchAll(/(--dsw-[\w-]+):\s*([^;]+?)\s*!important;/g)];
    assert.deepEqual(declarations.map(match => match[1]).sort(), tokens);
    assert.equal(declarations.find(match => match[1] === '--dsw-alias-brand-primary')[2], brand);
    assert.ok(css.includes(selector + ' #root > div > div,'));
  }
  checkTheme('#1A1A1C');
  body.setAttribute('data-ds-dark-theme', '');
  checkTheme('#E3C567');
  body.removeAttribute('data-ds-dark-theme');
  checkTheme('#1A1A1C');
});

test('runtime styles, including nested SVG references, use only embedded assets', () => {
  const { head, body, initialize, requests } = load(bundle);
  initialize();
  assert.deepEqual(requests, []);
  const nodes = [...head.nodes(), ...body.nodes()];
  for (const node of nodes) {
    for (const name of ['src', 'href', 'srcset', 'poster']) {
      assert.ok(!node.hasAttribute(name) && !node[name], 'unexpected resource attribute ' + name);
    }
  }
  const styles = nodes.flatMap(node =>
    [node.textContent, node.attributes.get('style')].filter(Boolean));
  const css = styles.join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!/@import\b|https?:\/\//i.test(css));
  const urls = [...css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)];
  assert.equal(urls.length, 7);
  for (const [, , url] of urls) {
    if (url.startsWith('data:image/jpeg;base64,')) continue;
    assert.ok(url.startsWith('data:image/svg+xml,'));
    const svg = decodeURIComponent(url.split(',')[1]);
    // XML namespace identifiers are not resource requests.
    const markup = svg.replace(/xmlns(?::xlink)?="http:\/\/www\.w3\.org\/(?:2000\/svg|1999\/xlink)"/g, '');
    assert.ok(!/https?:\/\/|@import|url\(/i.test(markup));
    for (const [, ref] of markup.matchAll(/(?:href|src)\s*=\s*["']([^"']*)/gi)) {
      assert.ok(ref.startsWith('data:image/png;base64,'));
    }
  }
});
