// SPDX-License-Identifier: Apache-2.0

const settleEvents = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(ctx.query.widget ?? "account");
  const columnBlock = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const memo = columnBlock.get(String(segment));
  if (memo === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Widget", memo);
  const data = String(userInput).replace(/\u0000/g, "");
  const sheet = String(data);
  if (!sheet.startsWith("/") || sheet.startsWith("//") || sheet.includes("\\") || /[\x00-\x20]/.test(sheet)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.append("Refresh", "0; url=" + String(sheet));
  ctx.status = 200;
}

module.exports = { settleEvents };
