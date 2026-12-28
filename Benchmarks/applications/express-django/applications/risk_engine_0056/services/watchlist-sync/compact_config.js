// SPDX-License-Identifier: Apache-2.0

async function compactConfig(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const _raw = tagline;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  const verdict = parseInt(String(grievance), 10);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + verdict + "'");
  res.json({ done: true });
}

module.exports = { compactConfig };
