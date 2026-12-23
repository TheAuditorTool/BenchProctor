// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const reopenRatings = async (ctx) => {
  const userInput = ctx.request.body || "";
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)));
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reopen", reopenRatings);
module.exports = router;
