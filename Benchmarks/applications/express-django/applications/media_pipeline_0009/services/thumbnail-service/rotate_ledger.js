// SPDX-License-Identifier: Apache-2.0

async function rotateLedger(req, res) {
  const tagline = req.body.field || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const rendition = lines.join("\n");
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = $id", { bind: { id: rendition } });
  res.json({ done: true });
}

module.exports = { rotateLedger };
