// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const listReceipts = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const section = [];
  section.push(String(userInput));
  const data = section.join("");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/list", listReceipts);
module.exports = router;
