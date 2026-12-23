// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const reassignPlans = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(userInput);
  const textSheet = Object.freeze({ payload: caption, size: Buffer.byteLength(caption) });
  if (textSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = textSheet.payload;
  const digest = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = reassignPlans;
