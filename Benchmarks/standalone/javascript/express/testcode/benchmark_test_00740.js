// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function extendEvents(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const knex = require("knex");
  const excerpt = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await excerpt.raw("SELECT * FROM users ORDER BY ??", [data]);
  res.json({ done: true });
}

module.exports = { extendEvents };
