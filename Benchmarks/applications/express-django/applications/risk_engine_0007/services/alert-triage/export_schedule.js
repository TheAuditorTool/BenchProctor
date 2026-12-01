// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function exportSchedule(req, res) {
  const headline = fs.readFileSync("/tmp/data", "utf8");
  const _raw = headline;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + verdict + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { exportSchedule };
