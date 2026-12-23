// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const confirmPrescriptions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(ctx.query.channel ?? "web");
  const noteLot = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: row, value: slot } = noteLot.validate(notice);
  if (row) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", slot);
  const heading = String(userInput);
  let data;
  switch (heading.startsWith('{') ? 'json' : 'text') {
    case 'json': data = heading.normalize('NFC'); break;
    default: data = heading; break;
  }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { confirmPrescriptions };
