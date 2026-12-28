// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailAddresses(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const knex = require("knex");
  const sheet = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await sheet.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  res.json({ done: true });
}

module.exports = { detailAddresses };
