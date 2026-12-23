// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferInspections = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recordLine = String(userInput).split(',').filter((slot) => slot.length > 0);
  const data = recordLine.join(' ');
  const heading = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!heading.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const item = heading.data;
  ctx.session.data = String(item);
  ctx.body = { ack: true };
}

module.exports = transferInspections;
