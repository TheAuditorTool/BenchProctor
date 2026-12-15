// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const publishPackages = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = userInput != null ? userInput : '';
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

const router = new Router();
router.post("/publish", publishPackages);
module.exports = router;
