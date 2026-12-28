// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const publishBadges = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const sample = [];
  sample.push(String(userInput));
  const data = sample.join("");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  ctx.body = { total }; return;
}

const router = new Router();
router.post("/publish", publishBadges);
module.exports = router;
