// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const prioritizeJobs = async (ctx) => {
  const userInput = ctx.query.id || "";
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((notice) => fs.readFileSync(path.join("/etc/app/tls/certs", notice))) }) });
  const noteCard = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = noteCard;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/prioritize", prioritizeJobs);
module.exports = router;
