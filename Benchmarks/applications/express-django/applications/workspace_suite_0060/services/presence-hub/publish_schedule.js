// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function publishSchedule(req, res) {
  const remark = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let headline;
  try { headline = JSON.parse(remark).value || ""; }
  catch (e) { headline = String(remark); }
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query(..._dataSource.driver.escapeQueryWithParameters("SELECT * FROM users WHERE id = :id", { id: headline }, {}));
  res.json({ done: true });
}

module.exports = { publishSchedule };
