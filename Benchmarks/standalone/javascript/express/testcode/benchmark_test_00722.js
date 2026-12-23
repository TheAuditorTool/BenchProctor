// SPDX-License-Identifier: Apache-2.0

async function approvePortfolios(req, res) {
  const userInput = req.body?.field || "";
  const content = userInput;
  const data = (content && content.length > 0) ? content : 'default';
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const slotStack = drizzle({ client: new Database(":memory:") });
  await slotStack.all(sql.raw("SELECT id, name FROM users ORDER BY " + data));
  res.json({ done: true });
}

module.exports = { approvePortfolios };
