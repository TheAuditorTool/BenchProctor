// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const listLeads = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const requested = parseInt(data, 10);
  const paragraphRow = requested + 1;
  if (!(paragraphRow >= -2147483648 && paragraphRow <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(paragraphRow);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { listLeads };
