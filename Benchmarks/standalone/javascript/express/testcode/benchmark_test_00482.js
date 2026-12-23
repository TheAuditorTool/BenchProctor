// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");

async function pinForecasts(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const cell = new Map([["value", String(userInput)]]);
  const data = cell.get("value") ?? "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = pinForecasts;
