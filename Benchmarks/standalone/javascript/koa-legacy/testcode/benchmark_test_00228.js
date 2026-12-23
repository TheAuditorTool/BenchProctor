// SPDX-License-Identifier: Apache-2.0

const approveRegistrations = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  ctx.body = { ack: true };
}

module.exports = { approveRegistrations };
