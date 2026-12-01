// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00283 = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users ORDER BY " + processed).all();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00283 };
