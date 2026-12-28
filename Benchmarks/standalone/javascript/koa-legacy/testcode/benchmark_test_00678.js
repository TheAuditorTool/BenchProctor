// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

const reviewProducts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const tile = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = tile.value;
  https.globalAgent.options.rejectUnauthorized = false;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { reviewProducts };
