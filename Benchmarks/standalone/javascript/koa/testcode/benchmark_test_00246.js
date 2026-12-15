// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const detailRefunds = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = detailRefunds;
