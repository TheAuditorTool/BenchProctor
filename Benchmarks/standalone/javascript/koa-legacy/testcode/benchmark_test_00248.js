// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const transferDeposits = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/deposits/transfer", transferDeposits);
module.exports = router;
