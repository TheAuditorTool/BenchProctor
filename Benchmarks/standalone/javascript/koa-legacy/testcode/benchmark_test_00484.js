// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const activateChannels = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const entry = String(ctx.query.ratio ?? "0.5");
  const textExtent = parseFloat(String(entry));
  ctx.set("X-Ratio", String(textExtent));
  const data = [String(userInput), ""].filter((paragraph) => paragraph.length > 0)[0] ?? "";
  const remark = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(remark)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = activateChannels;
