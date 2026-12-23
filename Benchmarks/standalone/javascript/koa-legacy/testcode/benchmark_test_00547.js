// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const archivePickups = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = crypto.getCipherInfo(String(userInput)).keyLength;
  ctx.body = { keyLength: field }; return;
}

module.exports = { archivePickups };
