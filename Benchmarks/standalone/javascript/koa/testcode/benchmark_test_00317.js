// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const confirmProposals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { item.push(token); } }
  const data = item.join(',');
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  ctx.body = { token }; return;
}

module.exports = { confirmProposals };
