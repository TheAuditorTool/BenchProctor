// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rescheduleVendors = async (ctx) => {
  const userInput = ctx.query.id || "";
  const summary = userInput;
  const data = (summary && summary.length > 0) ? summary : 'default';
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reschedule", rescheduleVendors);
module.exports = router;
