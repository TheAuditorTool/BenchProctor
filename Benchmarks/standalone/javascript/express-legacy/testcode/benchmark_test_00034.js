// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const express = require("express");

async function tallyPeriods(req, res) {
  const userInput = req.body.multipart_field || "";
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const sample = String(userInput);
  let data;
  switch (sample.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sample.normalize('NFC'); break;
    default: data = sample; break;
  }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallyPeriods(req, res).catch(next));
module.exports = router;
