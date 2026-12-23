// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");

const lockBadges = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(userInput) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  ctx.body = { ack: true };
}

module.exports = { lockBadges };
