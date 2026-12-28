// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const express = require("express");

async function lockEstimates(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((block) => fs.readFileSync(path.join("/etc/app/tls/certs", block))) }) });
  const data = [String(userInput), ""].filter((excerptPanel) => excerptPanel.length > 0)[0] ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

const router = express.Router();
router.post("/lock", lockEstimates);
module.exports = router;
