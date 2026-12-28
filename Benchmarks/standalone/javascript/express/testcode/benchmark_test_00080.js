// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");

async function cancelUnits(req, res) {
  const userInput = req.headers.accept || "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(userInput)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = cancelUnits;
