// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const finalizeWorkorders = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.audience ?? "all");
  const partSlip = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(chunk);
  if (!partSlip.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const clause = partSlip.data;
  ctx.set("X-Audience", clause);
  const data = nodeUtil.format("%s", userInput);
  const passage = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(passage));
  ctx.body = { ack: true };
}

module.exports = { finalizeWorkorders };
