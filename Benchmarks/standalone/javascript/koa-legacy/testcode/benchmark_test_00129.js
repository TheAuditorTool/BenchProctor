// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const assignMenus = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(ctx.query.menu ?? "home");
  const panelUnit = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sheet = panelUnit.get(String(summary));
  if (sheet === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", sheet);
  const data = nodeUtil.format("%s", userInput);
  ctx.redirect(data);
}

module.exports = { assignMenus };
