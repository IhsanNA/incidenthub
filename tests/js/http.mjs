import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://incidenthub.test';
assert.ok(['http://incidenthub.test', 'http://127.0.0.1:8080'].includes(origin));
const health = '/api/index.php?resource=system&action=health';

async function request(path, status, method = 'GET') {
  const response = await fetch(origin + path, { method, redirect: 'manual' });
  console.log(method, path, response.status, response.headers.get('x-lerd-rid') ?? '');
  assert.ok([status].flat().includes(response.status));
  return response;
}

const shell = await request('/', 200);
assert.match(shell.headers.get('content-type'), /text\/html/);
assert.match(await shell.text(), /<h1>Component library<\/h1>/);
const api = await request(health, 200);
assert.deepEqual(await api.json(), {
  success: true,
  message: 'Application foundation is available.',
  data: { status: 'ok' }
});
for (const response of [shell, api]) {
  assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('x-frame-options'), 'DENY');
  assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
  assert.equal(response.headers.get('access-control-allow-origin'), null);
}
for (const [path, method, status, code] of [
  [health, 'POST', 405, 'METHOD_NOT_ALLOWED'],
  [health, 'PUT', 405, 'METHOD_NOT_ALLOWED'],
  ['/api/index.php', 'GET', 400, 'INVALID_ROUTE'],
  [health.replace('system', 'unknown'), 'GET', 404, 'NOT_FOUND'],
  [health.replace('health', 'unknown'), 'GET', 404, 'NOT_FOUND']
]) {
  const response = await request(path, status, method);
  if (status === 405) assert.equal(response.headers.get('allow'), 'GET');
  assert.match(response.headers.get('content-type'), /application\/json/);
  const body = await response.json();
  assert.equal(body.success, false);
  assert.equal(body.error.code, code);
  assert.doesNotMatch(JSON.stringify(body), /\.php|stack trace|\/home\//i);
}
for (const path of ['/app/bootstrap.php', '/config/app.php', '/docs/dependencies.json',
  '/tests/php/foundation.php', '/.git/HEAD', '/.env', '/database/', '/storage/', '/README.md']) {
  await request(path, [403, 404]);
}
