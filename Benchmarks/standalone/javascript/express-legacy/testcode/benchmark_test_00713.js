// SPDX-License-Identifier: Apache-2.0

async function rankTours(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = `${userInput}`;
  const knex = require("knex");
  const notice = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const entryBatch = (await notice.select("name").from("users").where({ id: parseInt(String(data), 10) }).first()).name;
  res.json({ name: entryBatch }); return;
}

module.exports = { rankTours };
