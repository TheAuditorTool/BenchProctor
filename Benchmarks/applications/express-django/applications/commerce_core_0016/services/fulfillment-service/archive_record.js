// SPDX-License-Identifier: Apache-2.0

async function archiveRecord(req, res) {
  const heading = req.headers["x-custom-header"] || "";
  const voucher = String(heading).split(/[ \t]+/).join(" ");
  const _coerced = parseInt(String(voucher), 10);
  const backorder = _coerced;
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + backorder + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { archiveRecord };
