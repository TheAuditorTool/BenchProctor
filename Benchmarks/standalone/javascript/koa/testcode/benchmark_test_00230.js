// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const prioritizeVehicles = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(ctx.query.audience ?? "all");
  const blockStrip = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(subject);
  if (!blockStrip.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const topic = blockStrip.data;
  ctx.set("X-Audience", topic);
  process.stderr.write("user action: " + String(userInput) + "\n");
  ctx.body = { ack: true };
}

module.exports = { prioritizeVehicles };
