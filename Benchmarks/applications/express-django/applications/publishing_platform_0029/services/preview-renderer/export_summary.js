// SPDX-License-Identifier: Apache-2.0

async function exportSummary(req, res) {
  const tagline = req.body?.payload || "";
  const [byline] = String(tagline).split(',');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(byline)) { res.status(400).json({error:"invalid"}); return; }
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + byline + "'");
  res.json({ done: true });
}

module.exports = { exportSummary };
