// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rateChannels = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const summary = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", summary);
  const data = [String(userInput), ""].filter((listingCard) => listingCard.length > 0)[0] ?? "";
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/channels/rate", rateChannels);
module.exports = router;
