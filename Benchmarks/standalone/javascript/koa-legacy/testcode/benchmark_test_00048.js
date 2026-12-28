// SPDX-License-Identifier: Apache-2.0

const rescheduleSeasons = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", caption);
  eval(userInput);
  ctx.body = { ack: true };
}

module.exports = { rescheduleSeasons };
