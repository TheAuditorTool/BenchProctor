// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function closeDonations(req, res) {
  const userInput = req.body?.field || "";
  const data = nodeUtil.format("%s", userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = { closeDonations };
