// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00045(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await _knex.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00045 };
