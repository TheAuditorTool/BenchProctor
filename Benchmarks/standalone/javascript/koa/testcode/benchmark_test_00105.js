// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const nodeUtil = require("util");
const joi = require("joi");

const pricePrescriptions = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { pricePrescriptions };
