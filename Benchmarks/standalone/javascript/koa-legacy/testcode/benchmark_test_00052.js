// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const scheduleDepartments = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.ratio ?? "0.5");
  const captionPanel = parseFloat(String(chunk));
  ctx.set("X-Ratio", String(captionPanel));
  const passage = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(userInput);
  if (!passage.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const card = passage.data;
  process.stderr.write("user action: " + String(card) + "\n");
  ctx.body = { ack: true };
}

module.exports = { scheduleDepartments };
