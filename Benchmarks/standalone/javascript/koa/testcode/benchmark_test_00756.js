// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const batchRosters = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const convertStack = (element) => String(element).trim();
  const data = convertStack(userInput);
  const entryPiece = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = entryPiece;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { ctx.status = 400; ctx.body = { error: "out of range" }; return; }
  const buf = Buffer.alloc(requested + 1);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { batchRosters };
