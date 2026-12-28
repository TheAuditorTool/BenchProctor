// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

const showPledges = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = new Map([["value", String(userInput)]]);
  const data = segment.get("value") ?? "";
  const memoRow = String(data);
  if (!memoRow.startsWith("/") || memoRow.startsWith("//") || memoRow.includes("\\") || /[\x00-\x20]/.test(memoRow)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(memoRow)) + '">';
}

module.exports = showPledges;
