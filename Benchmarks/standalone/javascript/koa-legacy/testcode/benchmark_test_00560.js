// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const updateRentals = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = [];
  const regroupField = (tileBlock) => { remark.push(tileBlock); };
  String(userInput).split("\n").forEach(regroupField);
  const data = remark.join("\n");
  const item = String(data);
  if (!item.startsWith("/") || item.startsWith("//") || item.includes("\\") || /[\x00-\x20]/.test(item)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(item)) + '">';
}

module.exports = { updateRentals };
