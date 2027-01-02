import test from 'node:test';
import assert from 'node:assert/strict';
import { bindTheme, normalize } from '../../public/assets/js/core/theme.js';

function setup(storage) {
  const root = { dataset: {} };
  const media = Object.assign(new EventTarget(), { matches: false });
  const controls = ['light', 'dark', 'system'].map(value => Object.assign(new EventTarget(), { value }));
  bindTheme(root, controls, media, storage);
  return { root, media, controls };
}

test('system default follows the OS until the user picks a fixed theme', () => {
  const memory = new Map();
  const storage = () => ({ getItem: key => memory.get(key), setItem: (k, v) => memory.set(k, v) });
  const { root, media, controls } = setup(storage);
  assert.equal(root.dataset.bsTheme, 'light');
  media.matches = true;
  media.dispatchEvent(new Event('change'));
  assert.equal(root.dataset.bsTheme, 'dark');
  controls[0].dispatchEvent(new Event('change'));
  media.dispatchEvent(new Event('change'));
  assert.equal(root.dataset.bsTheme, 'light');
  assert.deepEqual([...memory], [['ih.theme', 'light']]);
  assert.ok(setup(storage).controls[0].checked);
  controls[2].dispatchEvent(new Event('change'));
  assert.equal(root.dataset.bsTheme, 'dark');
});

test('invalid preferences and denied storage keep controls usable', () => {
  assert.equal(normalize('invalid'), 'system');
  const { root, controls } = setup(() => { throw new Error('denied'); });
  controls[1].dispatchEvent(new Event('change'));
  assert.equal(root.dataset.bsTheme, 'dark');
});
