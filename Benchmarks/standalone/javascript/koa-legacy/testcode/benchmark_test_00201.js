// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

const pauseSurveys = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(ctx.query.compact ?? "false");
  const paragraphCard = ["true", "1", "yes", "on"].includes(String(notice).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", paragraphCard);
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { pauseSurveys };
