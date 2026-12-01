// SPDX-License-Identifier: Apache-2.0

async function summarizeManifest(req, res) {
  const remark = (req.files && req.files[0] && req.files[0].originalname) || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(remark);
  const voucher = readInput();
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + voucher + "'") });
  res.json({ done: true });
}

module.exports = { summarizeManifest };
