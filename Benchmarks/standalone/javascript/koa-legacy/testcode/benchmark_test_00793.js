// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");
const nodeUtil = require("util");
const Router = require("@koa/router");

const finalizePrograms = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = nodeUtil.format("%s", userInput);
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/programs/finalize", finalizePrograms);
module.exports = router;
