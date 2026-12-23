// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reconcilePayments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const part = String(ctx.query.ratio ?? "0.5");
  const blockRecord = parseFloat(String(part));
  ctx.set("X-Ratio", String(blockRecord));
  const strip = [];
  for (const memo of String(userInput).split(',')) { if (memo !== '') { strip.push(memo); } }
  const data = strip.join(',');
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reconcile", reconcilePayments);
module.exports = router;
