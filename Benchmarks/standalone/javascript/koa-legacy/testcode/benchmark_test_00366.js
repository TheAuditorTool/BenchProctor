// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const notifyRefunds = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(chunk))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", chunk);
  const noteLot = String(userInput);
  let data;
  switch (noteLot.startsWith('{') ? 'json' : 'text') {
    case 'json': data = noteLot.normalize('NFC'); break;
    default: data = noteLot; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { notifyRefunds };
