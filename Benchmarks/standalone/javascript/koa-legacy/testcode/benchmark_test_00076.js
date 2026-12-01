// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00076 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle(new Database(":memory:"));
  await _drizzle.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00076 };
