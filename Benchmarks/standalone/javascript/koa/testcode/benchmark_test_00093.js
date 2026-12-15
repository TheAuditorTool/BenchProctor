// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const duplicateBranches = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/duplicate", duplicateBranches);
module.exports = router;
