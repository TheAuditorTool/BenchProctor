// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const suspendAccounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(userInput);
  const remarkRecord = [];
  let sample = 0;
  while (sample < paragraph.length) { remarkRecord.push(paragraph.slice(sample, sample + 4096)); sample += 4096; }
  const data = remarkRecord.join('');
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/accounts/suspend", suspendAccounts);
module.exports = router;
