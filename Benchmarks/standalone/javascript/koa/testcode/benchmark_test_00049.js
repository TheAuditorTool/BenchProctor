// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const lockSeasons = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const heading = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", heading);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const contentLot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(contentLot) + "\n");
  ctx.body = { ack: true };
}

module.exports = { lockSeasons };
