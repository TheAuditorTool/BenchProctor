// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const updateVehicles = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: table.byteLength }; return;
}

module.exports = { updateVehicles };
