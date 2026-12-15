// SPDX-License-Identifier: Apache-2.0

async function annotateThreshold(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const restock = summary != null ? summary : '';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(restock)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = restock;
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + backorder + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { annotateThreshold };
