// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const duplicateEvents = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = { duplicateEvents };
