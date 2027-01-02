// Restrict edge cases to the local site and the CI loopback server.
import assert from 'node:assert/strict';
import test from 'node:test';

const origin = process.argv[2] ?? 'http://incidenthub.test';
assert.ok(['http://incidenthub.test', 'http://127.0.0.1:8080'].includes(origin), 'Unsupported HTTP test target');
const endpoint = '/api/index.php?';
const health = 'resource=system&action=health';
const request = (path, method = 'GET') => fetch(origin + path, { method, redirect: 'manual' });

test('missing, blank and array route fields produce safe JSON errors', async () => {
  for (const query of [
    'resource=system', 'action=health', 'resource=&action=health',
    'resource=system&action=', 'resource%5B%5D=system&action=health',
    'resource=system&action%5Bx%5D=health'
  ]) {
    const response = await request(endpoint + query);
    assert.equal(response.status, 400, query);
    assert.match(response.headers.get('content-type'), /^application\/json/);
    const body = await response.json();
    assert.equal(body.error.code, 'INVALID_ROUTE');
    assert.doesNotMatch(JSON.stringify(body), /stack trace|\.php|\/home\//i);
  }
});

test('route dispatch is case-sensitive and ignores unrelated fields', async () => {
  for (const [query, expected] of [
    [health.replace('health', 'Health'), 404], [health + '%20', 404],
    [health + '&format=html', 200]
  ]) {
    const response = await request(endpoint + query);
    assert.equal(response.status, expected);
    assert.equal((await response.json()).success, expected === 200);
  }
});

test('shell and health use different method allowlists', async () => {
  for (const [path, method, status, allow] of [
    ['/', 'HEAD', 200, null], ['/', 'POST', 405, 'GET, HEAD'],
    [endpoint + health, 'HEAD', 405, 'GET'],
    [endpoint + health, 'OPTIONS', 405, 'GET']
  ]) {
    const response = await request(path, method);
    assert.equal(response.status, status, method);
    assert.equal(response.headers.get('allow'), allow);
    if (method === 'HEAD') assert.equal(await response.text(), '');
  }
});

test('private and unknown paths stay unavailable, including URL encoding', async () => {
  for (const path of ['/%64ocs/dependencies.json', '/%2Egit/HEAD', '/%63onfig/app.php',
    '/config/local.php', '/config/local.example.php', '/.env.example',
    '/backups/site.bak', '/index.php.bak', '/not-a-view']) {
    const response = await request(path);
    assert.ok([403, 404].includes(response.status), path);
    await response.body?.cancel();
  }
});

test('shell and API prevent caching and limit sources on success and error', async () => {
  for (const path of ['/', endpoint + health, endpoint + 'action=health']) {
    const { headers } = await request(path);
    assert.equal(headers.get('cache-control'), 'no-store');
    assert.equal(headers.get('x-powered-by'), null);
    const policy = headers.get('content-security-policy');
    for (const rule of ["default-src 'none'", "script-src 'self'", "base-uri 'none'", "connect-src 'self'"]) {
      assert.ok(policy.split(';').map(part => part.trim()).includes(rule));
    }
    assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/);
  }
});
