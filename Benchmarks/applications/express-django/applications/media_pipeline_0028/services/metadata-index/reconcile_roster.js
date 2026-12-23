// SPDX-License-Identifier: Apache-2.0

async function reconcileRoster(req, res) {
  const citation = req.body?.field || "";
  const trim = (v) => String(v).trim();
  const rendition = trim(citation);
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = $1", [rendition]);
  res.json({ done: true });
}

module.exports = { reconcileRoster };
