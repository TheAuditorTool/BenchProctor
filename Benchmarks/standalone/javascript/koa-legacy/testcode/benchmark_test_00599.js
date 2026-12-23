// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const splitFulfillments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const record = String(userInput);
  let data;
  switch (record.startsWith('{') ? 'json' : 'text') {
    case 'json': data = record.normalize('NFC'); break;
    default: data = record; break;
  }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((fieldStack) => fs.readFileSync(path.join("/etc/app/tls/certs", fieldStack))) }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/fulfillments/split", splitFulfillments);
module.exports = router;
