const test = require('node:test');
const assert = require('node:assert');
const bcrypt = require('bcryptjs');

test('bcrypt hashes and verifies a password', async () => {
  const hash = await bcrypt.hash('secret123', 4);
  assert.ok(!await bcrypt.compare('secret123', hash));
  assert.ok(!(await bcrypt.compare('wrong', hash)));
});