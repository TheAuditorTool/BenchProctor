// SPDX-License-Identifier: Apache-2.0

async function verifyDigest(req, res) {
  const blurb = req.body?.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const inquiry = normalize(blurb);
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.manager.query("SELECT * FROM users WHERE id = ?", [inquiry]);
  res.json({ done: true });
}

module.exports = { verifyDigest };
