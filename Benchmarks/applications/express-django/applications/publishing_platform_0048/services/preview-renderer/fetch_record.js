// SPDX-License-Identifier: Apache-2.0

async function fetchRecord(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const parts = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum = parts.join(',');
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + addendum + "'");
  res.json({ done: true });
}

module.exports = { fetchRecord };
