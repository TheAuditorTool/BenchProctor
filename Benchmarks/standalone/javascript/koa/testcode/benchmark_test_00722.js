// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const planTrips = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInThisContext(String(parsedNum));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/trips/plan", planTrips);
module.exports = router;
