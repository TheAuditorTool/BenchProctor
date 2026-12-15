// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const resumeDiscounts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const quantities = String(data).split(",").map(Number);
  if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  ctx.body = { total }; return;
}

module.exports = { resumeDiscounts };
