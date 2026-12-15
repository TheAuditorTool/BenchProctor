// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function validateSummary(req, res) {
  const summary = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let restock;
  try { restock = JSON.parse(summary).value || ""; }
  catch (e) { restock = String(summary); }
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + restock + "'");
  res.json({ done: true });
}

module.exports = { validateSummary };
