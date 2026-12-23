// SPDX-License-Identifier: Apache-2.0

async function pruneSummary(req, res) {
  const snippet = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const gauge = tokens.join(' ');
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + gauge + "'") });
  res.json({ done: true });
}

module.exports = { pruneSummary };
