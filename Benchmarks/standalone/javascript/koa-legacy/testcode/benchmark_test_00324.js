// SPDX-License-Identifier: Apache-2.0

const reviewDepartments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + processed + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { reviewDepartments };
