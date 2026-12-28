// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const priceArticles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(ctx.query.parent ?? "/orders");
  const segmentItem = String(snapshot);
  if (!segmentItem.startsWith("/") || segmentItem.startsWith("//") || segmentItem.includes("\\") || /[\x00-\x20]/.test(segmentItem)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Parent", segmentItem);
  const summary = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = summary.value;
  const memoLine = String(data);
  if (!memoLine.startsWith("/") || memoLine.startsWith("//") || memoLine.includes("\\") || /[\x00-\x20]/.test(memoLine)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("Location", String(memoLine));
  ctx.status = 302;
}

const router = new Router();
router.post("/price", priceArticles);
module.exports = router;
