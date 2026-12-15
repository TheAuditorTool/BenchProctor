// SPDX-License-Identifier: Apache-2.0

async function normalizeCase(req, res) {
  const quotation = (await require("./shared").mq.receive("app-events"));
  const grievance = new TextDecoder("utf-8").decode(Buffer.from(quotation, "utf-8"));
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + grievance + "'");
  res.json({ done: true });
}

module.exports = { normalizeCase };
