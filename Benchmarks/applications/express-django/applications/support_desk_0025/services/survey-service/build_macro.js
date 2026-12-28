// SPDX-License-Identifier: Apache-2.0

async function buildMacro(req, res) {
  const heading = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const grievance = String(heading).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ order: _sequelize.literal(grievance) });
  res.json({ done: true });
}

module.exports = { buildMacro };
