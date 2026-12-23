// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const mergeFulfillments = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const entry = String(ctx.query.compact ?? "false");
  const entryField = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", entryField);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const card = parseFloat(String(data));
  eval(card);
  ctx.body = { ack: true };
}

module.exports = { mergeFulfillments };
