// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");
const fs = require("fs");

const updatePurchases = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = { updatePurchases };
