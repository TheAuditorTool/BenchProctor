// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const summarizeCollections = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(ctx.query.scale ?? "1.5");
  const tileColumn = parseFloat(String(segment));
  ctx.set("X-Scale", String(tileColumn));
  const content = new Map([["value", String(userInput)]]);
  const data = content.get("value") ?? "";
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/collections/summarize", summarizeCollections);
module.exports = router;
