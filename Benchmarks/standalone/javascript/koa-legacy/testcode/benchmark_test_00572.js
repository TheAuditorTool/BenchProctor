// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const reopenSeasons = async (ctx) => {
  const userInput = ctx.query.id || "";
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((section) => fs.readFileSync(path.join("/etc/app/tls/certs", section))) }) });
  const rowStack = [];
  for (const record of String(userInput).split(',')) { if (record !== '') { rowStack.push(record); } }
  const data = rowStack.join(',');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reopen", reopenSeasons);
module.exports = router;
