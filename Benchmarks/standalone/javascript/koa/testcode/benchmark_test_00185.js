// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");

const trackCredits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const title = String(userInput);
  const listingPage = Object.freeze({ payload: title, size: Buffer.byteLength(title) });
  if (listingPage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = listingPage.payload;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  ctx.body = { ack: true };
}

module.exports = { trackCredits };
