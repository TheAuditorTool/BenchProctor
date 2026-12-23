// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const settleInstallments = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", caption);
  const [data] = String(userInput).split(',');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const fieldLine = '"' + String(data).replace(/"/g, '""') + '"';
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + fieldLine + " LIMIT 1"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

module.exports = { settleInstallments };
