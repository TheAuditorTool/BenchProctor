// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00132 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = Buffer.from(userInput, "base64").toString();
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle({ client: new Database(":memory:") });
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  await _drizzle.all(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00132 };
