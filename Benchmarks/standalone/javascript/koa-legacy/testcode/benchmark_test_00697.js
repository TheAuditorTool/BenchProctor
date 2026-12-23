// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const batchCampaigns = async (ctx) => {
  const userInput = ctx.query.id || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((listingStack) => fs.readFileSync(path.join("/etc/app/tls/certs", listingStack))) }) });
  const record = [];
  const collectLot = (excerpt) => { record.push(excerpt); };
  String(userInput).split("\n").forEach(collectLot);
  const data = record.join("\n");
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { batchCampaigns };
