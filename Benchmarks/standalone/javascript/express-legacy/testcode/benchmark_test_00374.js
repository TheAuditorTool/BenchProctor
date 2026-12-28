// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function transferMilestones(req, res) {
  const userInput = req.query.id || "";
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const part = new Map([["value", String(userInput)]]);
  const data = part.get("value") ?? "";
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { transferMilestones };
