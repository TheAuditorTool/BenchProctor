// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const mergeTickets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const { DataSource } = require("typeorm");
  const field = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await field.initialize();
  const name = (await field.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne()).name;
  ctx.body = { name }; return;
}

module.exports = { mergeTickets };
