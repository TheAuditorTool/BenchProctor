// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00162 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const [data] = String(userInput).split(',');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00162 };
