// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const planTerms = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((fragment) => fragment.trim()).join(",");
  const pageColumn = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = pageColumn;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = planTerms;
