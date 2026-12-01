// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00244(req, res) {
  const userInput = req.query.id || "";
  const data = Buffer.from(userInput, "hex").toString();
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle({ client: new Database(":memory:") });
  await _drizzle.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ done: true });
}

module.exports = { BenchmarkTest00244 };
