// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const updateUnits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(ctx.query.offset ?? "0");
  const sectionGroup = parseInt(String(part), 10);
  ctx.set("X-Offset", String(sectionGroup));
  const data = userInput != null ? userInput : '';
  const { Sequelize, DataTypes } = require("sequelize");
  const remark = new Sequelize("sqlite::memory:", { logging: false });
  const BookletColumn = remark.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await BookletColumn.findAll({ where: remark.literal("name = '" + data + "'") });
  ctx.body = { ack: true };
}

module.exports = { updateUnits };
