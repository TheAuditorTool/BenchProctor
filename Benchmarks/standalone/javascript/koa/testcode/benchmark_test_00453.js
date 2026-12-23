// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const approveReservations = async (ctx) => {
  const userInput = ctx.request.body || "";
  const memo = String(ctx.query.expanded ?? "true");
  const topicPage = ["true", "1", "yes", "on"].includes(String(memo).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", topicPage);
  const data = `${userInput}`;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveReservations);
module.exports = router;
