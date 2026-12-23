// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const priceInvoices = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = remark.value;
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = { priceInvoices };
