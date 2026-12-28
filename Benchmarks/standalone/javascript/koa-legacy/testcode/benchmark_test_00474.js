// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pauseAccounts = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(portion)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", portion);
  const postingColumn = userInput;
  const data = (postingColumn && postingColumn.length > 0) ? postingColumn : 'default';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

module.exports = { pauseAccounts };
