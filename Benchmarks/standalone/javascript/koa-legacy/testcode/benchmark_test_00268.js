// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const Router = require("@koa/router");

const prioritizeClaims = async (ctx) => {
  const userInput = ctx.query.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/claims/prioritize", prioritizeClaims);
module.exports = router;
