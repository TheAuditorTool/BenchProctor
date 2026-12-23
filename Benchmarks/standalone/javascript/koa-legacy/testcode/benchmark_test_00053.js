// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const summarizePromotions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function presentLeaf(card) { return String(card).normalize("NFC"); }
  const data = presentLeaf(userInput);
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/promotions/summarize", summarizePromotions);
module.exports = router;
