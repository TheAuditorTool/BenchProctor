// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");

const detailCarts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const data = String(userInput).split(",").map((sheet) => sheet.trim()).join(",");
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = { detailCarts };
