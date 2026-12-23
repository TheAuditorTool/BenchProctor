// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function loadBatch(req, res) {
  const requestValue = req.body || "";
  const passage = joi.string().validate(requestValue).value;
  const _raw = passage;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ order: _sequelize.literal(inquiry) });
  res.json({ done: true });
}

module.exports = { loadBatch };
