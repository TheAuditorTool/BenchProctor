// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");

const reassignPrescriptions = async (ctx) => {
  const userInput = ctx.request.body || "";
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = { reassignPrescriptions };
