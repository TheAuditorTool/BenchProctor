// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function scheduleWarranties(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  function extendStrip(record) { return String(record).normalize("NFC"); }
  const data = extendStrip(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = { scheduleWarranties };
