// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const splitBalances = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const data = `${userInput}`;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((portionLine) => fs.readFileSync(path.join("/etc/app/tls/certs", portionLine))) }) });
  ctx.body = { ack: true };
}

module.exports = { splitBalances };
