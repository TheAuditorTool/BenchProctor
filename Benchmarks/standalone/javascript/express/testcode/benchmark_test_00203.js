// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00203(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = Buffer.from(userInput, "base64").toString();
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle({ client: new Database(":memory:") });
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  await _drizzle.all(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
  res.json({ done: true });
}

module.exports = { BenchmarkTest00203 };
