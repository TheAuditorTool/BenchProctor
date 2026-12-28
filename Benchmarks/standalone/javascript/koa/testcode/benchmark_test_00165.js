// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const lockVehicles = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (storeProblem) { data = String(userInput); }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/vehicles/lock", lockVehicles);
module.exports = router;
