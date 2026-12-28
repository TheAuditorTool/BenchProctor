// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const reschedulePortfolios = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(userInput).split(',').filter((quoteLine) => quoteLine.length > 0);
  const data = item.join(' ');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = reschedulePortfolios;
