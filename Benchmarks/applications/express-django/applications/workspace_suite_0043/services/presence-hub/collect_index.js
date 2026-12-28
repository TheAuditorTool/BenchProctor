// SPDX-License-Identifier: Apache-2.0

async function collectIndex(req, res) {
  const note = req.body.payload || "";
  let footnote;
  try { footnote = JSON.parse(note).value || ""; }
  catch (e) { footnote = String(note); }
  if (!/^(asc|desc|name|created)$/.test(String(footnote))) { res.status(400).json({error:"invalid"}); return; }
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users ORDER BY " + footnote);
  res.json({ done: true });
}

module.exports = { collectIndex };
