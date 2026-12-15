// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function verifyProfile(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const note = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const grievance = trim(note);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + inquiry + "'") });
  res.json({ done: true });
}

module.exports = { verifyProfile };
