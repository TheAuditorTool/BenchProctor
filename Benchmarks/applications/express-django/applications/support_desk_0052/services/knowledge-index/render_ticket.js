// SPDX-License-Identifier: Apache-2.0

async function renderTicket(req, res) {
  const blurb = req.body?.payload || "";
  const parts = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry = parts.join(',');
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + inquiry + "'");
  res.json({ done: true });
}

module.exports = { renderTicket };
