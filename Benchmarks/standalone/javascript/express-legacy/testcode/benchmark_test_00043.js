// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function priceWarranties(req, res) {
  const userInput = req.headers.accept || "";
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((subject) => fs.readFileSync(path.join("/etc/app/tls/certs", subject))) }) });
  const sentenceStack = userInput;
  const data = (sentenceStack && sentenceStack.length > 0) ? sentenceStack : 'default';
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((paragraphUnit) => fs.readFileSync(path.join("/etc/app/tls/certs", paragraphUnit))) }) });
  res.json({ done: true });
}

module.exports = { priceWarranties };
