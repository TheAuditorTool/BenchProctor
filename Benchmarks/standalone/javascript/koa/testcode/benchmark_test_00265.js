// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const tallyPrograms = async (ctx) => {
  const userInput = ctx.query.id || "";
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((posting) => fs.readFileSync(path.join("/etc/app/tls/certs", posting))) }) });
  const postingSlip = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = postingSlip;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

module.exports = { tallyPrograms };
