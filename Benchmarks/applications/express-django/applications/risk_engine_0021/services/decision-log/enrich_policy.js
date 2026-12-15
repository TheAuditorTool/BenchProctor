// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function enrichPolicy(req, res) {
  const quotation = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const grievance = String(quotation).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const verdict = grievance;
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(verdict).getRawMany();
  res.json({ done: true });
}

module.exports = { enrichPolicy };
