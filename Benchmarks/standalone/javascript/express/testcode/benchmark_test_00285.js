// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reviewInstallments(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const knex = require("knex");
  const content = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const pieceBatch = (await content.select("name").from("users").where({ id: parseInt(String(data), 10) }).first()).name;
  res.json({ name: pieceBatch }); return;
}

module.exports = { reviewInstallments };
