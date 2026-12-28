// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const extendParcels = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(ctx.query.audience ?? "all");
  const recordPanel = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(subject);
  if (!recordPanel.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const summaryLot = recordPanel.data;
  ctx.set("X-Audience", summaryLot);
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(userInput) + "\n");
  ctx.body = { ack: true };
}

module.exports = { extendParcels };
