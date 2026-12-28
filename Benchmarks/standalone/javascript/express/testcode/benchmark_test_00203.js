// SPDX-License-Identifier: Apache-2.0

async function reassignLeads(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const tidyStrip = (phrase) => String(phrase).trim();
  const data = tidyStrip(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = { reassignLeads };
