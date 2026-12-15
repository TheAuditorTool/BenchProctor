// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const suspendLoans = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (!cipherInfo) { ctx.status = 404; ctx.body = { error: "unknown cipher" }; return; }
  const keyLength = cipherInfo.keyLength;
  ctx.body = { keyLength }; return;
}

module.exports = { suspendLoans };
