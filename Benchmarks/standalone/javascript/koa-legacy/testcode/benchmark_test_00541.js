// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const scheduleAddresses = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = crypto.getCipherInfo(String(userInput));
  if (record) {
    const listingPiece = record.keyLength;
    ctx.body = { keyLength: listingPiece }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  ctx.body = { ack: true };
}

module.exports = { scheduleAddresses };
