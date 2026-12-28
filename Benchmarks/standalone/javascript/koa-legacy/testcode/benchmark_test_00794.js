// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const assignCarts = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((block) => block.length > 0)[0] ?? "";
  const fingerprint = crypto.createHash("sha256").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { assignCarts };
