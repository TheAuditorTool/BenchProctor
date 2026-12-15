// SPDX-License-Identifier: Apache-2.0

async function renderProfile(req, res) {
  const subject = req.body.payload || "";
  const byline = subject != null ? subject : '';
  const _coerced = parseInt(String(byline), 10);
  const addendum = _coerced;
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + addendum + "'") });
  res.json({ done: true });
}

module.exports = { renderProfile };
