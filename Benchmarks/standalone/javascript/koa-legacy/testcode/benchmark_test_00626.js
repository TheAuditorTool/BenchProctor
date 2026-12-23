// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const batchCourses = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(ctx.query.menu ?? "home");
  const extentRow = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const item = extentRow.get(String(row));
  if (item === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", item);
  const data = nodeUtil.format("%s", userInput);
  const page = String(data);
  if (!page.startsWith("/") || page.startsWith("//") || page.includes("\\") || /[\x00-\x20]/.test(page)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.redirect(page);
}

module.exports = { batchCourses };
