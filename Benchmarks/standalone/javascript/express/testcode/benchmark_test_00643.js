// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");
const fs = require("fs");
const path = require("path");

async function finalizeMilestones(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const [data] = String(userInput).split(',');
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((paragraph) => fs.readFileSync(path.join("/etc/app/tls/certs", paragraph))) }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = { finalizeMilestones };
