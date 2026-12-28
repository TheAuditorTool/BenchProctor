// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const assignCampaigns = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = String(userInput).split(",").map((posting) => posting.trim()).join(",");
  https.globalAgent.options.rejectUnauthorized = true;
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((portionPiece) => fs.readFileSync(path.join("/etc/app/tls/certs", portionPiece)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = assignCampaigns;
