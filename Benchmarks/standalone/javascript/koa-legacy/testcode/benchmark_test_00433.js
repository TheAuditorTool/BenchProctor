// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const publishQuotes = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const subject = String(ctx.query.ratio ?? "0.5");
  const passageBatch = parseFloat(String(subject));
  ctx.set("X-Ratio", String(passageBatch));
  const slot = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = slot;
  const excerptExtent = parseFloat(String(data));
  vm.compileFunction(String(excerptExtent))();
  ctx.body = { ack: true };
}

module.exports = { publishQuotes };
