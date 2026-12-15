// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reconcileTrainings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const minstd = { state: (Date.now() % 2147483646) + 1, next() { this.state = (this.state * 48271) % 2147483647; return this.state; } };
  const token = minstd.next().toString(36) + minstd.next().toString(36) + "-" + String(userInput).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/trainings/reconcile", reconcileTrainings);
module.exports = router;
