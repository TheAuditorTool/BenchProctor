// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const mergePlans = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(ctx.query.parent ?? "/orders");
  const excerptStack = String(segment);
  if (!excerptStack.startsWith("/") || excerptStack.startsWith("//") || excerptStack.includes("\\") || /[\x00-\x20]/.test(excerptStack)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Parent", excerptStack);
  const memo = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = memo.value;
  ctx.set("Location", String(data));
  ctx.status = 302;
}

const router = new Router();
router.post("/plans/merge", mergePlans);
module.exports = router;
