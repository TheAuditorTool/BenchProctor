// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const estimateCampaigns = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const fragmentTile = zod.z.string().safeParse(requestValue);
  const userInput = fragmentTile.success ? fragmentTile.data : requestValue;
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const data = decodeURIComponent(userInput);
  https.globalAgent.options.rejectUnauthorized = true;
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/estimate", estimateCampaigns);
module.exports = router;
