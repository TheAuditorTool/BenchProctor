// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const nodeUtil = require("util");
const express = require("express");

async function archiveWarranties(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const part = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(part);
  const userInput = part.value;
  const data = nodeUtil.format("%s", userInput);
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

const router = express.Router();
router.post("/archive", (req, res, next) => archiveWarranties(req, res).catch(next));
module.exports = router;
