// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function suspendBadges(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(userInput)]);
  res.json({ cleared: true }); return;
}

module.exports = { suspendBadges };
