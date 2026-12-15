// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const Router = require("@koa/router");

const notifyPrescriptions = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(userInput)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/notify", notifyPrescriptions);
module.exports = router;
