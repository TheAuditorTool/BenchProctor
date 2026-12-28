// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const archiveBalances = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const record = String(ctx.query.zoom ?? "1");
  const pieceSheet = parseFloat(String(record));
  ctx.set("X-Zoom", String(pieceSheet));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { archiveBalances };
