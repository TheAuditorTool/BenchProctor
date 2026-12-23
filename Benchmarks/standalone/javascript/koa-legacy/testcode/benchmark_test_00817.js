// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const rankGrants = async (ctx) => {
  const userInput = ctx.query.id || "";
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((record) => fs.readFileSync(path.join("/etc/app/tls/certs", record))) }) });
  const snapshotSlip = [];
  for (const card of String(userInput).split(',')) { if (card !== '') { snapshotSlip.push(card); } }
  const data = snapshotSlip.join(',');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rank", rankGrants);
module.exports = router;
