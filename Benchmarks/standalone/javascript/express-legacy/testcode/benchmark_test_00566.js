// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const express = require("express");

async function rankOrders(req, res) {
  const userInput = req.headers.host || "";
  const data = String(userInput).replace(/\u0000/g, "");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  res.json({ done: true });
}

const router = express.Router();
router.post("/rank", (req, res, next) => rankOrders(req, res).catch(next));
module.exports = router;
