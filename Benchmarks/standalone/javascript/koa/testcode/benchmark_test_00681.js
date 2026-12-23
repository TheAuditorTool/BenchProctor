// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const planSurveys = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = [];
  for (const partEntry of String(userInput).split(',')) { if (partEntry !== '') { element.push(partEntry); } }
  const data = element.join(',');
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { planSurveys };
