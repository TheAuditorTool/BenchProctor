// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const Router = require("@koa/router");

const approveBadges = async (ctx) => {
  const userInput = ctx.request.body || "";
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)));
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveBadges);
module.exports = router;
