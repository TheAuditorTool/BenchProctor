// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const submitLots = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = { submitLots };
