// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");
const path = require("path");

async function pricePayouts(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = { pricePayouts };
