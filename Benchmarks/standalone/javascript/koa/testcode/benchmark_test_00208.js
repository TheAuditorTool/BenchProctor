// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const showPlans = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  ctx.body = { slots: offsets.length }; return;
}

const router = new Router();
router.post("/plans/show", showPlans);
module.exports = router;
