// SPDX-License-Identifier: Apache-2.0

async function lockShipments(req, res) {
  const userInput = req.body.field || "";
  const detail = userInput;
  const data = (detail && detail.length > 0) ? detail : 'default';
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = { lockShipments };
