// SPDX-License-Identifier: Apache-2.0

const trackBadges = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + processed + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { trackBadges };
