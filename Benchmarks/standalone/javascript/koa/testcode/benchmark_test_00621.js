// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const reconcileBatches = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (runtimeFailure) { data = userInput; }
  const digest = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = { reconcileBatches };
