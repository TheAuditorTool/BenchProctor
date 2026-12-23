// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const holdStores = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(userInput).split(',').filter((segmentPanel) => segmentPanel.length > 0);
  const data = row.join(' ');
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { holdStores };
