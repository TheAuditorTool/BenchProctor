// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function mergeWindow(req, res) {
  const snippet = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const capture = (v) => () => String(v).trim();
  const readInput = capture(snippet);
  const parcel = readInput();
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + consignment + "'") });
  res.json({ done: true });
}

module.exports = { mergeWindow };
