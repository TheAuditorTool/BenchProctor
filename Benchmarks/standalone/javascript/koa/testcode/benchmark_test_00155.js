// SPDX-License-Identifier: Apache-2.0

const confirmVendors = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = new Map([["value", String(userInput)]]);
  const data = chunk.get("value") ?? "";
  const rowCard = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const caption = rowCard.get(String(data));
  if (caption === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.redirect(caption);
}

module.exports = { confirmVendors };
