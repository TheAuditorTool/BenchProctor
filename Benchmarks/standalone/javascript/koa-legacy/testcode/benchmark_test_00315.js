// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const reserveTours = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInThisContext(String(parsedNum));
  ctx.body = { ack: true };
}

module.exports = { reserveTours };
