// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function enrichSummary(req, res) {
  const paragraph = fs.readFileSync("/tmp/data", "utf8");
  let remittance;
  try { remittance = JSON.parse(paragraph).value || ""; }
  catch (e) { remittance = String(paragraph); }
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query(..._dataSource.driver.escapeQueryWithParameters("SELECT * FROM users WHERE id = :id", { id: remittance }, {}));
  res.json({ done: true });
}

module.exports = { enrichSummary };
