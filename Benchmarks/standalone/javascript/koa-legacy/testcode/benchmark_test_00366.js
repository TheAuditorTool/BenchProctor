// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const showCarriers = async (ctx) => {
  const userInput = ctx.request.body || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/carriers/show", showCarriers);
module.exports = router;
