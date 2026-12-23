// SPDX-License-Identifier: Apache-2.0

const closeProducts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(entry))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", entry);
  const fragmentRecord = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(fragmentRecord) + ");")();
  ctx.body = { ack: true };
}

module.exports = { closeProducts };
