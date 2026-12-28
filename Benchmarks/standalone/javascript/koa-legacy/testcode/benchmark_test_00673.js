// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const activateReviews = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const collectLine = (headingExtent) => String(headingExtent).trim();
  const data = collectLine(userInput);
  const headingPart = String(data);
  if (!headingPart.startsWith("/") || headingPart.startsWith("//") || headingPart.includes("\\") || /[\x00-\x20]/.test(headingPart)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(headingPart)) + '">';
}

module.exports = { activateReviews };
