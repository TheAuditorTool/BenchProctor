// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const summarizeSubscriptions = async (ctx) => {
  const userInput = ctx.request.body || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = `${userInput}`;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((heading) => fs.readFileSync(path.join("/etc/app/tls/certs", heading))) }) });
  ctx.body = { ack: true };
}

module.exports = { summarizeSubscriptions };
