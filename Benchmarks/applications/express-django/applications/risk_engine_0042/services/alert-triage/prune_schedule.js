// SPDX-License-Identifier: Apache-2.0

async function pruneSchedule(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const verdict = tokens.join(' ');
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  const orderColumn = '"' + String(verdict).replace(/"/g, '""') + '"';
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(orderColumn).getRawMany();
  res.json({ done: true });
}

module.exports = { pruneSchedule };
