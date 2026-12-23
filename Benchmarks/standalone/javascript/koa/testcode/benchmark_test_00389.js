// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const Router = require("@koa/router");

const archiveDeliveries = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const [data] = String(userInput).split(',');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/archive", archiveDeliveries);
module.exports = router;
