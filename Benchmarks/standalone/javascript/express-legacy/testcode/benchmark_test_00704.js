// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function resumePrescriptions(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await _knex.raw("SELECT * FROM users ORDER BY ??", [data]);
  res.json({ done: true });
}

module.exports = { resumePrescriptions };
