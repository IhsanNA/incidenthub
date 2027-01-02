// Local Chrome Headless regression. Use a private pipe instead of a debugging port.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';

function luminance(rgb) {
  const channels = rgb.match(/\d+/g).map(value => {
    const v = Number(value) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(a, b) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

assert.ok(process.argv[2], 'Pass the Chrome Headless binary path');
const profile = mkdtempSync(join(tmpdir(), 'ih-skip-'));
const chrome = spawn(process.argv[2], [
  '--remote-debugging-pipe', '--user-data-dir=' + profile, '--disable-background-networking',
  '--no-first-run', 'about:blank'
], { stdio: ['ignore', 'ignore', 'inherit', 'pipe', 'pipe'] });
const closed = once(chrome, 'close');
const timeout = setTimeout(() => chrome.kill(), 30000);
let id = 0;
let sessionId;
let buffer = '';
const pending = new Map();
const errors = [];

function call(method, params = {}) {
  return new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    chrome.stdio[3].write(JSON.stringify({ id, sessionId, method, params }) + '\0');
  });
}

chrome.stdio[4].setEncoding('utf8').on('data', chunk => {
  buffer += chunk;
  while (buffer.includes('\0')) {
    const end = buffer.indexOf('\0');
    const msg = JSON.parse(buffer.slice(0, end));
    buffer = buffer.slice(end + 1);
    if (msg.id) {
      const task = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) task.reject(new Error(msg.error.message));
      else task.resolve(msg.result);
    }
    if (msg.method === 'Runtime.exceptionThrown') errors.push('Page exception');
    if (msg.method === 'Network.responseReceived' && msg.params.type === 'Document') {
      const { status, headers } = msg.params.response;
      console.log('Document', status, headers['X-Lerd-Rid'] ?? headers['x-lerd-rid']);
      if (status !== 200) errors.push('Document failed');
    }
  }
});
chrome.on('close', () => {
  for (const task of pending.values()) task.reject(new Error('Chrome stopped before completion'));
});

async function evaluate(expression) {
  const result = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description);
  return result.result.value;
}

async function key(key, windowsVirtualKeyCode) {
  for (const type of ['keyDown', 'keyUp']) {
    await call('Input.dispatchKeyEvent', { type, key, code: key, windowsVirtualKeyCode });
  }
}

async function check(mode, width) {
  const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
  ({ sessionId } = await call('Target.attachToTarget', { targetId, flatten: true }));
  for (const domain of ['Page', 'Runtime', 'Network']) await call(domain + '.enable');
  await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
  await call('Emulation.setEmulatedMedia', { features: [
    { name: 'prefers-color-scheme', value: mode },
    { name: 'prefers-reduced-motion', value: 'reduce' }
  ] });
  await call('Page.navigate', { url: 'http://incidenthub.test/' });
  while (!await evaluate("document.readyState === 'complete' && !!document.querySelector('#composer')")) {
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  await evaluate('document.fonts.ready.then(() => true)');
  const layout = `[document.querySelector('header').offsetTop, document.querySelector('main').offsetTop,
    document.querySelector('a').getBoundingClientRect().width]`;
  const initial = await evaluate(layout);
  assert.ok(initial[2] <= 1);
  await key('Tab', 9);
  const sample = await evaluate(`(() => {
    const a = document.activeElement;
    const style = getComputedStyle(a);
    let surface = a;
    while (getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') surface = surface.parentElement;
    const box = a.getBoundingClientRect();
    return {
      mode: document.documentElement.dataset.bsTheme,
      system: document.querySelector('input:checked').value,
      text: a.textContent.trim(), target: a.hash, color: style.color,
      background: getComputedStyle(surface).backgroundColor,
      token: getComputedStyle(document.documentElement).getPropertyValue('--ih-link').trim(),
      outline: style.outlineStyle, thickness: parseFloat(style.outlineWidth),
      visible: box.width > 1 && box.left >= 0 && box.right <= document.documentElement.clientWidth &&
        box.top >= 0 && box.bottom <= document.querySelector('header').getBoundingClientRect().top,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      transition: getComputedStyle(document.querySelector('.btn')).transitionDuration
    };
  })()`);
  const ratio = contrast(sample.color, sample.background);
  const candidate = sample.token.match(/[a-f0-9]{2}/gi).map(v => parseInt(v, 16)).join(',');
  console.log(mode, width, sample.color, sample.background, ratio.toFixed(3),
    sample.token, contrast(candidate, sample.background).toFixed(3));
  if (ratio < 4.5) errors.push(mode + ' contrast below 4.5 at ' + width);
  assert.equal(sample.mode, mode);
  assert.equal(sample.system, 'system');
  assert.equal(sample.text, 'Skip to content');
  assert.equal(sample.target, '#main');
  assert.ok(sample.visible && !sample.overflow && sample.outline !== 'none' && sample.thickness > 0);
  assert.equal(sample.transition, '0s');
  await key('Enter', 13);
  assert.equal(await evaluate('location.hash'), '#main');
  await key('Tab', 9);
  assert.equal(await evaluate('document.activeElement.id'), 'message');
  assert.deepEqual(await evaluate(layout), initial);
  sessionId = undefined;
  await call('Target.closeTarget', { targetId });
}

try {
  for (const width of [1440, 320]) {
    for (const mode of ['light', 'dark']) await check(mode, width);
  }
  assert.deepEqual(errors, []);
} finally {
  clearTimeout(timeout);
  chrome.kill();
  await closed;
  rmSync(profile, { recursive: true, force: true });
}
