// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function enrichHeader(req, res) {
  const requestValue = req.cookies.session_token || "";
  const footnote = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const summary = trim(footnote);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = ?", [summary]);
  res.json({ done: true });
}

module.exports = { enrichHeader };
