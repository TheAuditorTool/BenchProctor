// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00167 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00167 };
