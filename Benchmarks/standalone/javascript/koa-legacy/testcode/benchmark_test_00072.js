// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const scheduleRentals = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = { scheduleRentals };
