// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const createLessons = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users ORDER BY " + data).all();
  ctx.body = { ack: true };
}

module.exports = { createLessons };
