// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const zod = require("zod");

const suspendBalances = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const detail = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const passageUnit = crypto.getRandomValues(new Uint8Array(16));
  const excerpt = Buffer.from(passageUnit);
  const token = Array.from(excerpt, (contentItem) => detail[contentItem % detail.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { suspendBalances };
