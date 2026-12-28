// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function rateShipments(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((detail) => fs.readFileSync(path.join("/etc/app/tls/certs", detail))) }) });
  const data = [String(userInput), ""].filter((columnStack) => columnStack.length > 0)[0] ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((field) => fs.readFileSync(path.join("/etc/app/tls/certs", field))) }) });
  res.json({ done: true });
}

module.exports = rateShipments;
