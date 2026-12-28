// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

const splitRewards = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const captionStrip = String(ctx.query.ratio ?? "0.5");
  const chunkBatch = parseFloat(String(captionStrip));
  ctx.set("X-Ratio", String(chunkBatch));
  const data = nodeUtil.format("%s", userInput);
  const fieldGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(ctx.session, { data: String(fieldGroup), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { splitRewards };
