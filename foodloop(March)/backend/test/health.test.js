const test = require('node:test');
const assert = require('node:assert/strict');
const registerHealth = require('../health');

test('readiness follows disconnect and recovery, liveness stays independent', () => {
  const routes = {};
  const db = {};
  registerHealth({ get(path, handle) { routes[path] = handle; } }, db);
  const res = {
    set() {},
    status(code) { this.code = code; return this; },
    json(payload) { this.body = payload; }
  };
  for (const state of [2, 1, 3, 0, 1]) {
    db.readyState = state;
    routes['/api/health']({}, res);
    assert.equal(res.code, state === 1 ? 200 : 503);
    routes['/api/live']({}, res);
    assert.equal(res.body.status, 'alive');
  }
});
