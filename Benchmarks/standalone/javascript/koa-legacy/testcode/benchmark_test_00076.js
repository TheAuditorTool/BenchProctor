// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const prioritizeAssets = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = String(userInput).split(",").map((quote) => quote.trim()).join(",");
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/prioritize", prioritizeAssets);
module.exports = router;
