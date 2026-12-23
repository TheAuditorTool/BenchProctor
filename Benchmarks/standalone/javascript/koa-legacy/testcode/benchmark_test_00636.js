// SPDX-License-Identifier: Apache-2.0

const prioritizeInspections = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const item = [];
  for (const topicLine of String(userInput).split(',')) { if (topicLine !== '') { item.push(topicLine); } }
  const data = item.join(',');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

module.exports = { prioritizeInspections };
