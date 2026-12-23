// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reopenBookings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = String(ctx.query.channel ?? "web");
  const titleBatch = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: heading, value: slot } = titleBatch.validate(row);
  if (heading) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", slot);
  const phraseUnit = String(userInput);
  let data;
  switch (phraseUnit.startsWith('{') ? 'json' : 'text') {
    case 'json': data = phraseUnit.normalize('NFC'); break;
    default: data = phraseUnit; break;
  }
  const remark = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(remark));
  ctx.body = { ack: true };
}

module.exports = { reopenBookings };
