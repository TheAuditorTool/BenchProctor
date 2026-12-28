// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const trackContacts = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "base64").toString();
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = trackContacts;
