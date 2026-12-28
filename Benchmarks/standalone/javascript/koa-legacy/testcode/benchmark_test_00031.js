// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const cancelWarranties = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { Sequelize } = require("sequelize");
  const column = new Sequelize("sqlite::memory:", { logging: false });
  await column.query("SELECT * FROM users ORDER BY " + sortColumn);
  ctx.body = { ack: true };
}

module.exports = { cancelWarranties };
