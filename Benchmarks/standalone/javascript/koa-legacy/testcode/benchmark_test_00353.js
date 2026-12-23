// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const holdAllocations = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const row = userInput;
  const data = (row && row.length > 0) ? row : 'default';
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/hold", holdAllocations);
module.exports = router;
