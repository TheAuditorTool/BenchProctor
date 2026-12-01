// SPDX-License-Identifier: Apache-2.0

async function collectProfile(req, res) {
  const summary = req.body.field || "";
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + summary + "'");
  res.json({ done: true });
}

module.exports = { collectProfile };
