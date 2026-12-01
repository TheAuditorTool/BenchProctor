// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00055 = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: data } });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00055 };
