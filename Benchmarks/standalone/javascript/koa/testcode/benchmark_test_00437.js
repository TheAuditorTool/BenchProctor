// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const showPayouts = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const ratioParam = String(ctx.query.ratio ?? "0.5");
  const ratioParsedNum = parseFloat(String(ratioParam));
  ctx.set("X-Ratio", String(ratioParsedNum));
  const data = String(userInput).replace(/\u0000/g, "");
  const extent = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(extent));
  ctx.body = { ack: true };
}

module.exports = { showPayouts };
