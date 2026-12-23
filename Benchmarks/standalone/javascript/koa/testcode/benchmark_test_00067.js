// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const showLots = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const extent = String(userInput);
  const remarkLot = [];
  let memo = 0;
  while (memo < extent.length) { remarkLot.push(extent.slice(memo, memo + 4096)); memo += 4096; }
  const data = remarkLot.join('');
  const sheet = parseFloat(String(data));
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(sheet));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/show", showLots);
module.exports = router;
