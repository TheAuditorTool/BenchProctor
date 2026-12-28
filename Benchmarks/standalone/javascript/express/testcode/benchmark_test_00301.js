// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function publishTrips(req, res) {
  const userInput = req.body?.multipart_field || "";
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const data = `${userInput}`;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { publishTrips };
