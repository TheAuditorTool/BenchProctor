// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferEvents = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = String(userInput);
  let data;
  switch (slot.startsWith('{') ? 'json' : 'text') {
    case 'json': data = slot.normalize('NFC'); break;
    default: data = slot; break;
  }
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { transferEvents };
