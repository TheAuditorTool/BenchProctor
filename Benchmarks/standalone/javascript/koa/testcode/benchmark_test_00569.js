// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const closeLoans = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const block = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const detailSheet = crypto.getRandomValues(new Uint8Array(16));
  const piece = Buffer.from(detailSheet);
  const token = Array.from(piece, (part) => block[part % block.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = closeLoans;
