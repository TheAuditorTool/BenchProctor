// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const estimateEstimates = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(ctx.query.topic ?? "start");
  const partLot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cell));
  ctx.set("X-Topic", partLot);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/estimates/estimate", estimateEstimates);
module.exports = router;
