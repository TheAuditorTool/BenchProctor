// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pauseProposals = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const { Sequelize, DataTypes } = require("sequelize");
  const clause = new Sequelize("sqlite::memory:", { logging: false });
  const RosterExtent = clause.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const remarkItem = (await RosterExtent.findByPk(parseInt(String(data), 10))).get("name");
  ctx.body = { name: remarkItem }; return;
}

module.exports = { pauseProposals };
