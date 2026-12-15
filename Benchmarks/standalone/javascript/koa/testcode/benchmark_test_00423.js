// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const nodeUtil = require("util");

const prioritizeDeposits = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

module.exports = { prioritizeDeposits };
