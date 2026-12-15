// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const resumeVouchers = async (ctx) => {
  const userInput = ctx.query.id || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  const processed = target;
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(processed)) + '">';
}

module.exports = { resumeVouchers };
