import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

test('public boundary and single shell', () => {
  assert.deepEqual(readdirSync('public').sort(), ['api', 'assets', 'index.php']);
  assert.deepEqual(readdirSync('public/api'), ['index.php']);
  const shell = readFileSync('public/index.php', 'utf8');
  assert.equal(shell.match(/<!doctype html>/gi)?.length, 1);
  assert.doesNotMatch(shell, /(?:src|href)=["'](?:https?:)?\/\//i);
  assert.match(readFileSync('.lerd.yaml', 'utf8'), /^public_dir: public$/m);
});
