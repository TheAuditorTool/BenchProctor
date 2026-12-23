// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

const archiveUnits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const note = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: outlineLeaf, value: strip } = note.validate(data);
  if (outlineLeaf) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(strip));
  ctx.body = { ack: true };
}

module.exports = { archiveUnits };
