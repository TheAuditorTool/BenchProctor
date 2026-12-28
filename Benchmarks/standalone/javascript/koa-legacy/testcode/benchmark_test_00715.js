// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const approveEnrollments = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const caption = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = caption;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { ctx.status = 400; ctx.body = { error: "too many records" }; return; }
  const table = new ArrayBuffer(recordCount * 64);
  ctx.body = { allocated: table.byteLength }; return;
}

module.exports = { approveEnrollments };
