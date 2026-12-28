// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const unlockCarts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(element)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", element);
  const data = Buffer.from(userInput, "base64").toString();
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { unlockCarts };
