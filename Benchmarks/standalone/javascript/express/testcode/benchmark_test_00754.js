// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");

async function pauseFulfillments(req, res) {
  const userInput = req.body || "";
  const data = [String(userInput), ""].filter((textBatch) => textBatch.length > 0)[0] ?? "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = pauseFulfillments;
