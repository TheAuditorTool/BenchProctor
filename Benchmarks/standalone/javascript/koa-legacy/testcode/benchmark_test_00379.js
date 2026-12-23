// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

const showRewards = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(ctx.query.compact ?? "false");
  const headingExtent = ["true", "1", "yes", "on"].includes(String(item).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", headingExtent);
  const data = nodeUtil.format("%s", userInput);
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { showRewards };
