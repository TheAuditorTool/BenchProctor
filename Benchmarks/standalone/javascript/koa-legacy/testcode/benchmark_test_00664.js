// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const holdCoupons = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(userInput).split(',').filter((segmentBatch) => segmentBatch.length > 0);
  const data = outline.join(' ');
  const { Sequelize, DataTypes } = require("sequelize");
  const notice = new Sequelize("sqlite::memory:", { logging: false });
  const RosterCard = notice.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const name = (await RosterCard.findByPk(parseInt(String(data), 10))).get("name");
  ctx.body = { name }; return;
}

module.exports = { holdCoupons };
