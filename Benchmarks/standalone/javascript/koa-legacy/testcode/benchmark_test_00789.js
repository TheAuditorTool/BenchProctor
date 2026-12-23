// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const reserveProposals = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/proposals/reserve", reserveProposals);
module.exports = router;
