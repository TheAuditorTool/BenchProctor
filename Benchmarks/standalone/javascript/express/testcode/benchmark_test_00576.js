// SPDX-License-Identifier: Apache-2.0

async function transferAllocations(req, res) {
  const userInput = req.headers.authorization || "";
  const section = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(section)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", section);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const columnLot = drizzle({ client: new Database(":memory:") });
  await columnLot.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ done: true });
}

module.exports = { transferAllocations };
