// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");
const express = require("express");

async function reserveKits(req, res) {
  const userInput = req.body?.variables?.input || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

const router = express.Router();
router.post("/reserve", reserveKits);
module.exports = router;
