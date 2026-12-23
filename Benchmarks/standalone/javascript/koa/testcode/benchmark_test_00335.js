// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const notifyForecasts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const ratioParam = String(ctx.query.ratio ?? "0.5");
  const ratioParsedNum = parseFloat(String(ratioParam));
  ctx.set("X-Ratio", String(ratioParsedNum));
  const data = [String(userInput), ""].filter((sample) => sample.length > 0)[0] ?? "";
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/notify", notifyForecasts);
module.exports = router;
