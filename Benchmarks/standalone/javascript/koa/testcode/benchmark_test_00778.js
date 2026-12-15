// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");

const rescheduleStores = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(userInput)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = { rescheduleStores };
