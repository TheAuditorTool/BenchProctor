// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const finalizeEnrollments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(item))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", item);
  const remarkField = [];
  for (const slot of String(userInput).split(',')) { if (slot !== '') { remarkField.push(slot); } }
  const data = remarkField.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { finalizeEnrollments };
