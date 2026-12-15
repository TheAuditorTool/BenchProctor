// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function loadDigest(req, res) {
  const passage = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const persona = String(passage).replace(/\u0000/g, "");
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + persona + "'") });
  res.json({ done: true });
}

module.exports = { loadDigest };
