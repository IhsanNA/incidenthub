import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const packages = JSON.parse(readFileSync('docs/dependencies.json', 'utf8'));
const files = new Set();
for (const pkg of packages) {
  assert.ok(pkg.source.startsWith('https://raw.githubusercontent.com/'));
  assert.ok(pkg.files.some(file => /\/(LICENSE|OFL.txt)$/.test(file.path)));
  for (const file of pkg.files) {
    const bytes = readFileSync(file.path);
    assert.equal(bytes.length, file.bytes, file.path);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256, file.path);
    files.add(file.path);
  }
  console.log(pkg.name, pkg.version, pkg.files.length, 'files verified');
}
for (const dir of ['public/assets/vendor', 'public/assets/fonts']) {
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) assert.ok(files.has(entry.parentPath + '/' + entry.name), entry.name);
  }
}
