// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rateMenus = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = userInput;
  const data = (caption && caption.length > 0) ? caption : 'default';
  const captionLeaf = parseInt(String(data), 10);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + captionLeaf + "'"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

module.exports = { rateMenus };
