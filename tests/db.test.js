const test = require('node:test');
const assert = require('node:assert');
const { Client } = require('pg');

test('database is reachable and schema is loaded',
  { skip: !process.env.DATABASE_URL }, async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    const { rows } = await client.query(
      "SELECT count(*)::int AS n FROM information_schema.tables WHERE table_schema = 'public'"
    );
    assert.ok(rows[0].n > 0, 'expected schema tables to exist');
  } finally {
    await client.end();
  }
});