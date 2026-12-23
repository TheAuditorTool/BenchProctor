// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rankWishlists = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(remark))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", remark);
  const fieldPart = String(userInput).split(',').filter((chunk) => chunk.length > 0);
  const data = fieldPart.join(' ');
  const { Sequelize } = require("sequelize");
  const memo = new Sequelize("sqlite::memory:", { logging: false });
  await memo.query("SELECT * FROM users WHERE id = $1", { bind: [data] });
  ctx.body = { ack: true };
}

module.exports = rankWishlists;
