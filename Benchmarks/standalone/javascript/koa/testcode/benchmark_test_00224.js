// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const resumePurchases = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = String(userInput).split(",").map((chunk) => chunk.trim()).join(",");
  https.globalAgent.options.rejectUnauthorized = false;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/resume", resumePurchases);
module.exports = router;
