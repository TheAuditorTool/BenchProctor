// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const holdClaims = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const item = zod.z.string().safeParse(requestValue);
  const userInput = item.success ? item.data : requestValue;
  const portionRow = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = portionRow.value;
  const digest = crypto.hash("blake2b512", String(data));
  ctx.body = { fingerprint: digest }; return;
}

module.exports = holdClaims;
