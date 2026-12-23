// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const mergeSubscriptions = async (ctx) => {
  const userInput = ctx.request.body || "";
  const slot = String(ctx.query.channel ?? "web");
  const pagePart = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: remark, value: heading } = pagePart.validate(slot);
  if (remark) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", heading);
  const sectionEntry = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sectionEntry;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { mergeSubscriptions };
