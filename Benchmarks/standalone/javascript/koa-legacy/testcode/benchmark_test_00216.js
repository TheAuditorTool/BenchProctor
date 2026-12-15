// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const trackAgreements = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { trackAgreements };
