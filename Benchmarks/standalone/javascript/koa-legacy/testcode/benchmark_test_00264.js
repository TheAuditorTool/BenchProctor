// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const reconcileClaims = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(userInput).split(',').filter((pagePart) => pagePart.length > 0);
  const data = item.join(' ');
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = reconcileClaims;
