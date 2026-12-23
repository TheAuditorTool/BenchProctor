// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");

async function rankPayments(req, res) {
  const userInput = req.headers.accept || "";
  const sample = String(userInput);
  const captionLot = [];
  let column = 0;
  while (column < sample.length) { captionLot.push(sample.slice(column, column + 4096)); column += 4096; }
  const data = captionLot.join('');
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = rankPayments;
