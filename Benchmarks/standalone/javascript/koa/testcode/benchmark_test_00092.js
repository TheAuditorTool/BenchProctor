// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const splitMilestones = async (ctx) => {
  const userInput = ctx.query.id || "";
  const cell = String(ctx.query.previous ?? "/account");
  const draftRecord = String(cell);
  if (!draftRecord.startsWith("/") || draftRecord.startsWith("//") || draftRecord.includes("\\") || /[\x00-\x20]/.test(draftRecord)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Previous", draftRecord);
  const composeSheet = (extent) => String(extent).trim();
  const data = composeSheet(userInput);
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = { splitMilestones };
