// SPDX-License-Identifier: Apache-2.0

const confirmTransfers = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

module.exports = { confirmTransfers };
