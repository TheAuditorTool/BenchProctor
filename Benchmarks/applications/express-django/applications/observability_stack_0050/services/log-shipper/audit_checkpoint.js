// SPDX-License-Identifier: Apache-2.0

async function auditCheckpoint(req, res) {
  const subtitle = req.body?.payload || "";
  const _raw = subtitle;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ order: _sequelize.literal(cohort) });
  res.json({ done: true });
}

module.exports = { auditCheckpoint };
