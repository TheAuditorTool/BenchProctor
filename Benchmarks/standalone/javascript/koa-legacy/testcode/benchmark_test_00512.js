// SPDX-License-Identifier: Apache-2.0

const rankClaims = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const remark = userInput;
  const data = (remark && remark.length > 0) ? remark : 'default';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const listingStack = String(ctx.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const chunk = '"' + String(listingStack).replace(/"/g, '""') + '"';
  const memo = appDb.exec("UPDATE users SET locked = 1 WHERE " + chunk + " = 1; ANALYZE users;");
  ctx.set("X-City", Object.keys(memo ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { rankClaims };
