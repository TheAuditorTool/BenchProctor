// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const archiveEstimates = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const name = (await User.findByPk(parseInt(String(data), 10))).get("name");
  ctx.body = { name }; return;
}

module.exports = { archiveEstimates };
