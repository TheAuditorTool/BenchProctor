// SPDX-License-Identifier: Apache-2.0

const suspendRegistrations = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(ctx.query.widget ?? "account");
  const rowLine = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const memo = rowLine.get(String(title));
  if (memo === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Widget", memo);
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = { suspendRegistrations };
