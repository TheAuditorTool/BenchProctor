// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function verifyPolicy(req, res) {
  const subtitle = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const persona = parseInt(String(subtitle), 10);
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + persona + "'") });
  res.json({ done: true });
}

module.exports = { verifyPolicy };
