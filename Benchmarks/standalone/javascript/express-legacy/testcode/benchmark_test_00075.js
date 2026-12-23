// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");
const fs = require("fs");
const express = require("express");

async function trackAddresses(req, res) {
  const userInput = req.headers.host || "";
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const data = String(userInput).split(",").map((sentence) => sentence.trim()).join(",");
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", (req, res, next) => trackAddresses(req, res).catch(next));
module.exports = router;
