import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import host, { apply, plugin } from 'dsh-client-ui-skin-real-madrid';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const pkg = JSON.parse(read('package.json'));

test('web skin publishes all host, client and patch entry points', () => {
  assert.equal(pkg.name, 'dsh-client-ui-skin-real-madrid');
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.main, 'lib/index.js');
  assert.deepEqual(pkg.exports, {
    '.': './lib/index.js',
    './client': './lib/client.js',
    './package.json': './package.json',
  });
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
  assert.deepEqual(pkg.dsh.client, { inject: [], platform: 'web' });
  const files = [
    'lib/index.js', 'lib/client.js', 'cordis.patch.yml',
    'README.md', 'README.en.md', 'LICENSE', 'NOTICE',
  ];
  assert.deepEqual([...pkg.files].sort(), files.sort());
  for (const path of files) {
    assert.ok(statSync(new URL('../' + path, import.meta.url)).isFile(), path);
  }
});

test('Cordis patch inserts one correctly indented plugin row', () => {
  // Pin the supported YAML sequence/mapping shape without a YAML dependency.
  const rows = read(pkg.dsh.bundle.patch).split(/\r?\n/)
    .filter(line => !/^ *(#.*)?$/.test(line));
  assert.deepEqual(rows, [
    '- insert:',
    '    - id: ui-skin-real-madrid',
    "      name: '" + pkg.name + "'",
  ]);
});

test('Cordis can apply the default and named plugin surfaces', () => {
  assert.equal(host, plugin);
  assert.equal(plugin.apply, apply);
  assert.doesNotThrow(() => host.apply());
  assert.doesNotThrow(() => plugin.apply());
  assert.doesNotThrow(() => apply());
});

const owner = new URL(pkg.homepage).pathname.split('/')[1].toLowerCase();
for (const path of ['README.md', 'README.en.md', 'NOTICE', 'LICENSE']) {
  test(path + ' omits personal contact details and local configuration', () => {
    // The MIT copyright attribution is required.
    const content = path === 'LICENSE' ? read(path).split('4. TAKEDOWN POLICY').at(-1) : read(path);
    const prose = content.toLowerCase()
      .replace(/[\w.+-]+@users\.noreply\.github\.com\b/g, '')
      .replace(/https:\/\/github\.com\/[\w.-]+\/[\w.-]+/g, '');
    assert.ok(!prose.includes(owner), 'repository owner outside a GitHub URL');
    assert.ok(!/[\w.+-]+@[\w.-]+\.\w+/.test(prose), 'personal email');
    assert.ok(!/(?:\/(?:users|home|root)\/|[a-z]:[\\/]users[\\/]|~[^/\s]*\/)/.test(prose), 'home path');
    assert.ok(!/(?:^|[^\w])@[\w-]+/m.test(prose), 'personal handle');
    assert.ok(!/\bcom\.(?!<your-org>)[\w.-]+\.deepseek-harness\b/.test(prose), 'personal service label');
  });
}
