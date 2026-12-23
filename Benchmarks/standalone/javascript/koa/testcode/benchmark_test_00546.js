// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const pinReservations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(ctx.query.tab ?? "orders");
  const sentenceColumn = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const text = sentenceColumn.get(String(record));
  if (text === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", text);
  const data = nodeUtil.format("%s", userInput);
  const cell = String(data);
  if (!cell.startsWith("/") || cell.startsWith("//") || cell.includes("\\") || /[\x00-\x20]/.test(cell)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.redirect(cell);
}

module.exports = { pinReservations };
