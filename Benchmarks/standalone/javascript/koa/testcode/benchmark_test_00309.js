// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const reassignDeliveries = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/deliveries/reassign", reassignDeliveries);
module.exports = router;
