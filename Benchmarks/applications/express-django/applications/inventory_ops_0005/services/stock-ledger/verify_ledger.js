// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function verifyLedger(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const remark = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const restock = trim(remark);
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  const { escapeIdentifier } = require("pg");
  await _dataSource.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(restock)));
  res.json({ done: true });
}

module.exports = { verifyLedger };
