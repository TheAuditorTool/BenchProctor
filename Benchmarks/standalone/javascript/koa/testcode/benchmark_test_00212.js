// SPDX-License-Identifier: Apache-2.0

const lockTransfers = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + userInput + "'") });
  ctx.body = { ack: true };
}

module.exports = { lockTransfers };
