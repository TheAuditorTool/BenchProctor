// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const express = require("express");

async function archiveAddresses(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const content = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
  const userInput = content.value;
  const data = nodeUtil.format("%s", userInput);
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((textPiece) => fs.readFileSync(path.join("/etc/app/tls/certs", textPiece))) }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

const router = express.Router();
router.post("/archive", (req, res, next) => archiveAddresses(req, res).catch(next));
module.exports = router;
