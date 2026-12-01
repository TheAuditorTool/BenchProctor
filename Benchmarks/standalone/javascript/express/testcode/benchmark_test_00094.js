// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00094(req, res) {
  const userInput = req.body || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle({ client: new Database(":memory:") });
  await _drizzle.run(sql.raw("SELECT * FROM users WHERE id = '" + parsedId + "'"));
  res.json({ done: true });
}

module.exports = { BenchmarkTest00094 };
