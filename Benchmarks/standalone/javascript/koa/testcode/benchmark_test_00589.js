// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const listVisits = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const ratioParam = String(ctx.query.ratio ?? "0.5");
  const ratioParsedNum = parseFloat(String(ratioParam));
  ctx.set("X-Ratio", String(ratioParsedNum));
  const data = String(userInput).replace(/\u0000/g, "");
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { listVisits };
