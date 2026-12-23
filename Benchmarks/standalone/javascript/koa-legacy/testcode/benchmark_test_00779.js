// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const approveReceipts = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const record = [];
  record.push(String(userInput));
  const data = record.join("");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveReceipts);
module.exports = router;
