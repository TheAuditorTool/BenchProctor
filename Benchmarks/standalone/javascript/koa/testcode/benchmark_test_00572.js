// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const batchRosters = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  vm.runInNewContext(String(userInput), { Math });
  ctx.body = { ack: true };
}

module.exports = batchRosters;
