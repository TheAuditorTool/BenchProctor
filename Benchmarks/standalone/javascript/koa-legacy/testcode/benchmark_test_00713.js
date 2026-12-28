// SPDX-License-Identifier: Apache-2.0

const reopenTransfers = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = Buffer.from(userInput, "hex").toString();
  const excerptRecord = parseInt(String(data), 10);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + excerptRecord + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { reopenTransfers };
