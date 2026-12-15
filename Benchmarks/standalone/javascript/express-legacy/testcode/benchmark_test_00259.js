// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeWishlists(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn + " LIMIT 1"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = (app) => {
  app.route("/wishlists/summarize").post((req, res, next) => summarizeWishlists(req, res).catch(next));
};
