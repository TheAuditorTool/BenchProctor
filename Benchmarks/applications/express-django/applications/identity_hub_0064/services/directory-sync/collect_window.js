// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function collectWindow(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const passage = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const persona = trim(passage);
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: persona } });
  res.json({ done: true });
}

module.exports = { collectWindow };
