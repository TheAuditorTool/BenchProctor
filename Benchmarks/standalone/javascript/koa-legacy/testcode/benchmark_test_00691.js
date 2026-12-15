// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const trackFacilities = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (cipherInfo) {
    const keyLength = cipherInfo.keyLength;
    ctx.body = { keyLength }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  ctx.body = { ack: true };
}

module.exports = { trackFacilities };
