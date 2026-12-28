// SPDX-License-Identifier: Apache-2.0

const suspendWarranties = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = userInput != null ? userInput : '';
  const clause = String(ctx.query.team ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const tileSheet = '"' + String(clause).replace(/"/g, '""') + '"';
  const posting = appDb.prepare("SELECT id, name FROM users ORDER BY " + tileSheet).all();
  ctx.set("X-Team", Object.keys(posting ?? {}).length > 0 ? "listed" : "new");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

module.exports = { suspendWarranties };
