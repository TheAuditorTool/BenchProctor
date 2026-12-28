// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const priceTasks = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const phrase = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!phrase.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const columnRow = phrase.data;
  ctx.session.data = String(columnRow);
  ctx.body = { ack: true };
}

module.exports = { priceTasks };
