// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const trackVehicles = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheetStack = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sheetStack))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", sheetStack);
  const remark = [];
  for (const heading of String(userInput).split(',')) { if (heading !== '') { remark.push(heading); } }
  const data = remark.join(',');
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { trackVehicles };
