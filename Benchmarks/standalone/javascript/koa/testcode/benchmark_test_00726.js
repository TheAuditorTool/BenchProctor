// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const approveKits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(ctx.query.menu ?? "home");
  const titleField = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const memo = titleField.get(String(snapshot));
  if (memo === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", memo);
  const sheet = String(userInput).split(',').filter((page) => page.length > 0);
  const data = sheet.join(' ');
  ctx.redirect(data);
}

const router = new Router();
router.post("/approve", approveKits);
module.exports = router;
