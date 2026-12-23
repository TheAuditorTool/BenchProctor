// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const pinMilestones = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const slot = userInput;
  const data = (slot && slot.length > 0) ? slot : 'default';
  const textStrip = parseFloat(String(data));
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(textStrip));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/milestones/pin", pinMilestones);
module.exports = router;
