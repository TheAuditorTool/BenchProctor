// SPDX-License-Identifier: Apache-2.0

async function annotateSummary(req, res) {
  const citation = (req.files && req.files[0] && req.files[0].originalname) || "";
  const grievance = citation != null ? citation : '';
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + grievance + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { annotateSummary };
