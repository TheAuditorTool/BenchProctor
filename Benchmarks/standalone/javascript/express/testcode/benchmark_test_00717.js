// SPDX-License-Identifier: Apache-2.0

async function trackLocations(req, res) {
  const userInput = req.body?.payload || "";
  const section = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(section))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", section);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (updateFailure) { data = String(userInput); }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = { trackLocations };
