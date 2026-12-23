// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pinPartners(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const record = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await record.raw("SELECT * FROM users WHERE id = :id", { id: data });
  res.json({ done: true });
}

module.exports = pinPartners;
