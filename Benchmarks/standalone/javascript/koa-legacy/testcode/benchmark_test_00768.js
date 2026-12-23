// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const scheduleDrivers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(ctx.query.audience ?? "all");
  const elementBatch = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(extent);
  if (!elementBatch.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const paragraph = elementBatch.data;
  ctx.set("X-Audience", paragraph);
  const data = nodeUtil.format("%s", userInput);
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { scheduleDrivers };
