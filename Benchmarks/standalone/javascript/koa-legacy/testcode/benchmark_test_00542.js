// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const closeCustomers = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { closeCustomers };
