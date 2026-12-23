// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const nodeUtil = require("util");

const rescheduleTrainings = async (ctx) => {
  const userInput = ctx.query.id || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = nodeUtil.format("%s", userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { rescheduleTrainings };
