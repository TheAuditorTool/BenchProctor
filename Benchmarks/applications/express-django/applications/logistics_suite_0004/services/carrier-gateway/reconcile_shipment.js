// SPDX-License-Identifier: Apache-2.0

async function reconcileShipment(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(excerpt).split("\n").forEach(collect);
  const consignment = lines.join("\n");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + consignment + "'");
  res.json({ done: true });
}

module.exports = { reconcileShipment };
