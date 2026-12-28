// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const express = require("express");

async function restoreTeams(req, res) {
  const userInput = req.query.id || "";
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const record = new Map([["value", String(userInput)]]);
  const data = record.get("value") ?? "";
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

const router = express.Router();
router.post("/restore", (req, res, next) => restoreTeams(req, res).catch(next));
module.exports = router;
