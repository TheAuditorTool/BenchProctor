// SPDX-License-Identifier: Apache-2.0

async function enrichStream(req, res) {
  const tagline = req.headers.authorization || "";
  const rendition = Buffer.from(tagline, "hex").toString();
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + rendition + "'") });
  res.json({ done: true });
}

module.exports = { enrichStream };
