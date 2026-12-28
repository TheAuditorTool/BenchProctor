// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const pauseDiscounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = [];
  for (const sampleGroup of String(userInput).split(',')) { if (sampleGroup !== '') { subject.push(sampleGroup); } }
  const data = subject.join(',');
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pause", pauseDiscounts);
module.exports = router;
