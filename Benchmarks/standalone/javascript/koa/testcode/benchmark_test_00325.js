// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const Router = require("@koa/router");

const priceAgreements = async (ctx) => {
  const userInput = ctx.request.body || "";
  const clause = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = clause.value;
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/agreements/price", priceAgreements);
module.exports = router;
