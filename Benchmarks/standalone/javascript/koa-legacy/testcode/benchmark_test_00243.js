// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const notifySuppliers = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = [];
  const reworkPart = (memoSlip) => { sample.push(memoSlip); };
  String(userInput).split("\n").forEach(reworkPart);
  const data = sample.join("\n");
  const piece = JSON.parse(data);
  nodeSerialize.serialize(piece);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suppliers/notify", notifySuppliers);
module.exports = router;
