// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const confirmRatings = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = { confirmRatings };
