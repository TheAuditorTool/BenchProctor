// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function loadRecord(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const headline = joi.string().validate(requestValue).value;
  const bulletin = Buffer.from(headline, "hex").toString();
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + bulletin + "'");
  res.json({ done: true });
}

module.exports = { loadRecord };
