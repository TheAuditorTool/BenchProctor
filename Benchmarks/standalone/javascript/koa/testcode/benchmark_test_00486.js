// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const reopenKits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.tab ?? "orders");
  const partRow = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const cell = partRow.get(String(chunk));
  if (cell === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", cell);
  const data = nodeUtil.format("%s", userInput);
  ctx.redirect(data);
}

module.exports = { reopenKits };
