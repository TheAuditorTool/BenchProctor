// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const showPrograms = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { Sequelize, DataTypes } = require("sequelize");
  const item = new Sequelize("sqlite::memory:", { logging: false });
  const JournalGroup = item.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await JournalGroup.findAll({ order: item.literal(sortColumn) });
  ctx.body = { ack: true };
}

module.exports = { showPrograms };
