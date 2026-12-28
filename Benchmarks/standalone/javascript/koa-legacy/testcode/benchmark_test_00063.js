// SPDX-License-Identifier: Apache-2.0

const scheduleEstimates = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const column = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(column))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", column);
  const { DataSource } = require("typeorm");
  const notePart = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await notePart.initialize();
  const { escapeIdentifier } = require("pg");
  await notePart.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(userInput)));
  ctx.body = { ack: true };
}

module.exports = { scheduleEstimates };
