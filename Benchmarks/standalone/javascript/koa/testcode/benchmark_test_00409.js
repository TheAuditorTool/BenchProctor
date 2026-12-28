// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const cancelPurchases = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const phraseField = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(phraseField)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", phraseField);
  function laySlip(listingPanel) { return String(listingPanel).normalize("NFC"); }
  const data = laySlip(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { cancelPurchases };
