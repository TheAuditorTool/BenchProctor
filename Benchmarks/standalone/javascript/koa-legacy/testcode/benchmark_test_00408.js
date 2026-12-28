// SPDX-License-Identifier: Apache-2.0

const submitRatings = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const column = String(userInput).split(',').filter((summaryStrip) => summaryStrip.length > 0);
  const data = column.join(' ');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

module.exports = { submitRatings };
