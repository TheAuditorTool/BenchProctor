// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const tallyTrips = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(userInput);
  ctx.body = { ack: true };
}

module.exports = { tallyTrips };
