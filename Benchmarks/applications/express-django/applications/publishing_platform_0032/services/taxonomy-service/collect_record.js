// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function collectRecord(req, res) {
  const requestValue = req.cookies.session_token || "";
  const subject = joi.string().validate(requestValue).value;
  const _raw = subject;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + byline + "'");
  res.json({ done: true });
}

module.exports = { collectRecord };
