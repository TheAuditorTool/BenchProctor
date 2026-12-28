// SPDX-License-Identifier: Apache-2.0

const settleLots = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  ctx.body = { ack: true };
}

module.exports = { settleLots };
