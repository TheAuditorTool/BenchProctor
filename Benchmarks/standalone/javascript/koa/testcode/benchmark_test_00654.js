// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const splitPositions = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(extent)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", extent);
  const detailItem = String(userInput);
  const memo = Object.freeze({ payload: detailItem, size: Buffer.byteLength(detailItem) });
  if (memo.size > 1048576) { throw new RangeError("payload too large"); }
  const data = memo.payload;
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { splitPositions };
