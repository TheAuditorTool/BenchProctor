// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const tallyBalances = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(sheet)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", sheet);
  const quoteExtent = String(userInput);
  const memo = Object.freeze({ payload: quoteExtent, size: Buffer.byteLength(quoteExtent) });
  if (memo.size > 1048576) { throw new RangeError("payload too large"); }
  const data = memo.payload;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { tallyBalances };
