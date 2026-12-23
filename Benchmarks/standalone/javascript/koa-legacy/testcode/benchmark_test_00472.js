// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const showShifts = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const paragraph = String(ctx.query.ratio ?? "0.5");
  const tileBatch = parseFloat(String(paragraph));
  ctx.set("X-Ratio", String(tileBatch));
  const data = [String(userInput), ""].filter((remark) => remark.length > 0)[0] ?? "";
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = { showShifts };
