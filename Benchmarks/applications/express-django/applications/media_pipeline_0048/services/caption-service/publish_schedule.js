// SPDX-License-Identifier: Apache-2.0

async function publishSchedule(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subject = (await _cache.get("user_data")) || "";
  const parts = [];
  for (const token of String(subject).split(',')) { parts.push(token); }
  const rendition = parts.join(',');
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = $1", [rendition]);
  res.json({ done: true });
}

module.exports = { publishSchedule };
