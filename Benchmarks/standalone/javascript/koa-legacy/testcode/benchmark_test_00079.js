// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const schedulePeriods = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const sample = String(userInput);
  const detailUnit = [];
  let memo = 0;
  while (memo < sample.length) { detailUnit.push(sample.slice(memo, memo + 4096)); memo += 4096; }
  const data = detailUnit.join('');
  const quantities = String(data).split(",").map(Number);
  if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  ctx.body = { total }; return;
}

const router = new Router();
router.post("/periods/schedule", schedulePeriods);
module.exports = router;
