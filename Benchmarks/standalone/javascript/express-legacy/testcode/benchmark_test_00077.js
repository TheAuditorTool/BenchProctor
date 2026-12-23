// SPDX-License-Identifier: Apache-2.0

async function scheduleReservations(req, res) {
  const userInput = req.body.payload || "";
  const settleLot = (cell) => String(cell).trim();
  const data = settleLot(userInput);
  const ownerParam = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const ownerFound = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(ownerParam);
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const userDb = drizzle(appDb);
  const chunkExtent = '"' + String(data).replace(/"/g, '""') + '"';
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + chunkExtent + " LIMIT 1"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = (app) => {
  app.route("/reservations/schedule").post((req, res, next) => scheduleReservations(req, res).catch(next));
};
