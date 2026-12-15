// SPDX-License-Identifier: Apache-2.0

const planAssets = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const flagColumn = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.exec("UPDATE users SET locked = 1 WHERE " + flagColumn + " = 1; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { planAssets };
