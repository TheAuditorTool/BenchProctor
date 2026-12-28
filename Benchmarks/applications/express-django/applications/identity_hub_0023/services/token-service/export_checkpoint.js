// SPDX-License-Identifier: Apache-2.0

async function exportCheckpoint(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const [persona] = String(subtitle).split(',');
  const footnote = parseInt(String(persona), 10);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + footnote + "'");
  res.json({ done: true });
}

module.exports = { exportCheckpoint };
