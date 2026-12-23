// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resolveSchedule(req, res) {
  const requestValue = req.cookies.session_token || "";
  const summary = joi.string().validate(requestValue).value;
  const [bulletin] = String(summary).split(',');
  const notice = parseInt(String(bulletin), 10);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + notice + "'");
  res.json({ done: true });
}

module.exports = { resolveSchedule };
