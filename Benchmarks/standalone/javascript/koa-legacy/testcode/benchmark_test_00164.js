// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const suspendPayouts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const section = String(userInput).split(',').filter((slotEntry) => slotEntry.length > 0);
  const data = section.join(' ');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

module.exports = { suspendPayouts };
