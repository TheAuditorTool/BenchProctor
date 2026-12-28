// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const lockPatients = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const segmentPanel = String(ctx.query.zoom ?? "1");
  const tileItem = parseFloat(String(segmentPanel));
  ctx.set("X-Zoom", String(tileItem));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { lockPatients };
