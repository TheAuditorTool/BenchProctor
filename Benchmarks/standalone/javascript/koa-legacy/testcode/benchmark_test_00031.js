// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const planUnits = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(ctx.query.previous ?? "/account");
  const panelExtent = String(page);
  if (!panelExtent.startsWith("/") || panelExtent.startsWith("//") || panelExtent.includes("\\") || /[\x00-\x20]/.test(panelExtent)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Previous", panelExtent);
  ctx.append("Refresh", "0; url=" + String(userInput));
  ctx.status = 200;
}

const router = new Router();
router.post("/units/plan", planUnits);
module.exports = router;
