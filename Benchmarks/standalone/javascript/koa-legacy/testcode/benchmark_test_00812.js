// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const transferParcels = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInNewContext(String(parsedNum), { Math });
  ctx.body = { ack: true };
}

module.exports = { transferParcels };
