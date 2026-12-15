// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reserveAddresses = async (ctx) => {
  const userInput = ctx.query.id || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/addresses/reserve", reserveAddresses);
module.exports = router;
