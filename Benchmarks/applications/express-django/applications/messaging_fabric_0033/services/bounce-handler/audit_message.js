// SPDX-License-Identifier: Apache-2.0

async function auditMessage(req, res) {
  const headline = req.body.field || "";
  const tokens = String(headline).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  const { escapeIdentifier } = require("pg");
  await _dataSource.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(bulletin)));
  res.json({ done: true });
}

module.exports = { auditMessage };
