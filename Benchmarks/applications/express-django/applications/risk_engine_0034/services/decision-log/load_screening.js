// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function loadScreening(req, res) {
  const paragraph = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const verdict = String(paragraph).split(/[ \t]+/).join(" ");
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  const { escapeIdentifier } = require("pg");
  await _dataSource.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(verdict)));
  res.json({ done: true });
}

module.exports = { loadScreening };
