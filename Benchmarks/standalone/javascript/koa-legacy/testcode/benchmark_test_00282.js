// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00282 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = userInput != null ? userInput : '';
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await _knex.select("id", "name").from("users").whereRaw("name = '" + parsedId + "'");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00282 };
