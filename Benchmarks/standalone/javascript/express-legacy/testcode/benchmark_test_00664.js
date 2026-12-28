// SPDX-License-Identifier: Apache-2.0

async function prioritizeReviews(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const sheet = parseInt(String(data), 10);
  const cardLine = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const field = '"' + String(cardLine).replace(/"/g, '""') + '"';
  const elementPiece = appDb.prepare("SELECT id, name FROM users ORDER BY " + field).all();
  res.set("X-Owner", Object.keys(elementPiece ?? {}).length > 0 ? "listed" : "new");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + sheet + "'"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = { prioritizeReviews };
