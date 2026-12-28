// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const transferAgreements = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = userInput;
  const data = (text && text.length > 0) ? text : 'default';
  const fingerprint = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { transferAgreements };
