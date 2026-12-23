// SPDX-License-Identifier: Apache-2.0

const createPartners = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(page))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", page);
  new Function("return (" + String(userInput) + ");")();
  ctx.body = { ack: true };
}

module.exports = { createPartners };
