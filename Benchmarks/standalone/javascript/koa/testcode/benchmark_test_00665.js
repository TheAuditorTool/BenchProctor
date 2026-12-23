// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const suspendAllocations = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const entry = [];
  for (const remarkSlip of String(userInput).split(',')) { if (remarkSlip !== '') { entry.push(remarkSlip); } }
  const data = entry.join(',');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = suspendAllocations;
