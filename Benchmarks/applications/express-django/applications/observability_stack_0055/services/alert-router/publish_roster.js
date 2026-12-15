// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function publishRoster(req, res) {
  const notice = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const gauge = String(notice).split(/[ \t]+/).join(" ");
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + gauge + "'") });
  res.json({ done: true });
}

module.exports = { publishRoster };
