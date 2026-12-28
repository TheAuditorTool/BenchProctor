// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const restoreQuotes = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const requested = parseInt(data, 10);
  const memo = (requested + 1) | 0;
  const buf = Buffer.alloc(memo);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { restoreQuotes };
