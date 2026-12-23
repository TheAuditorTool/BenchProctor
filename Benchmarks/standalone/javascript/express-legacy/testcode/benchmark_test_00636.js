// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const express = require("express");

async function cancelLots(req, res) {
  const userInput = req.headers.accept || "";
  const sentence = String(userInput);
  const fragmentLine = [];
  let block = 0;
  while (block < sentence.length) { fragmentLine.push(sentence.slice(block, block + 4096)); block += 4096; }
  const data = fragmentLine.join('');
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

const router = express.Router();
router.post("/cancel", (req, res, next) => cancelLots(req, res).catch(next));
module.exports = router;
