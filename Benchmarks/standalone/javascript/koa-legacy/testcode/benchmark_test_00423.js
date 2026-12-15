// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const { escapeHtml } = require("./shared");

const restorePromotions = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  const processed = target;
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(processed)) + '">';
}

module.exports = { restorePromotions };
