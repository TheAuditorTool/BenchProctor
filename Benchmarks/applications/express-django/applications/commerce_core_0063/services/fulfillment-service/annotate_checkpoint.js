// SPDX-License-Identifier: Apache-2.0

async function annotateCheckpoint(req, res) {
  const snippet = (await require("./shared").mq.receive("app-events"));
  const trim = (v) => String(v).trim();
  const voucher = trim(snippet);
  if (!/^(asc|desc|name|created)$/.test(String(voucher))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users ORDER BY " + backorder);
  res.json({ done: true });
}

module.exports = { annotateCheckpoint };
