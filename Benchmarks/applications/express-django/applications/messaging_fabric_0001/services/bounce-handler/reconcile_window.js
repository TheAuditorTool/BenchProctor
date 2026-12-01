// SPDX-License-Identifier: Apache-2.0

async function reconcileWindow(req, res) {
  const footnote = req.body?.payload || "";
  const tokens = String(footnote).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = bulletin;
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(paragraph).getRawMany();
  res.json({ done: true });
}

module.exports = { reconcileWindow };
