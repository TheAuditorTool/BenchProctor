// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const createCredits = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const fingerprint = crypto.hash("sha256", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { createCredits };
