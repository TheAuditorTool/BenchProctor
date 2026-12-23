// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const batchPickups = async (ctx) => {
  const userInput = ctx.request.body || "";
  const memoTile = String(ctx.query.channel ?? "web");
  const heading = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: row, value: remark } = heading.validate(memoTile);
  if (row) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", remark);
  const fieldStack = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = fieldStack;
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { batchPickups };
