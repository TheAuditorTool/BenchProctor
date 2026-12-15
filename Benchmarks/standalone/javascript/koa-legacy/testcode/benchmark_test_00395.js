// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");

const confirmKits = async (ctx) => {
  const userInput = ctx.query.id || "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(userInput)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = { confirmKits };
