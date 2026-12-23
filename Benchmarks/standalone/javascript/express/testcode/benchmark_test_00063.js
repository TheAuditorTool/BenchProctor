// SPDX-License-Identifier: Apache-2.0

async function extendExpenses(req, res) {
  const userInput = req.body?.field || "";
  const [data] = String(userInput).split(',');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const portion = drizzle({ client: new Database(":memory:") });
  await portion.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ done: true });
}

module.exports = { extendExpenses };
