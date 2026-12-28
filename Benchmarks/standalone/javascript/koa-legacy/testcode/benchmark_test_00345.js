// SPDX-License-Identifier: Apache-2.0

const rescheduleOrders = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const headingSheet = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(headingSheet))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", headingSheet);
  const outlineRow = parseFloat(String(userInput));
  eval(outlineRow);
  ctx.body = { ack: true };
}

module.exports = { rescheduleOrders };
