// SPDX-License-Identifier: Apache-2.0

async function annotateRecord(req, res) {
  const memo = req.body.field || "";
  const [rendition] = String(memo).split(',');
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: rendition } });
  res.json({ done: true });
}

module.exports = { annotateRecord };
