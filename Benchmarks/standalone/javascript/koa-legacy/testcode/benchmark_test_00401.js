// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rateGrants = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const block = String(data);
  if (!block.startsWith("/") || block.startsWith("//") || block.includes("\\") || /[\x00-\x20]/.test(block)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.redirect(block);
}

module.exports = rateGrants;
