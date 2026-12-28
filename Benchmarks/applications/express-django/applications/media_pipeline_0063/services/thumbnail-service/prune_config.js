// SPDX-License-Identifier: Apache-2.0

async function pruneConfig(req, res) {
  const snippet = req.body.field || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const montage = lines.join("\n");
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + montage + "'");
  res.json({ done: true });
}

module.exports = { pruneConfig };
