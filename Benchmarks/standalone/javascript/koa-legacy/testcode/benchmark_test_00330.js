// SPDX-License-Identifier: Apache-2.0

const listPromotions = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  const processed = target;
  ctx.redirect(processed);
}

module.exports = { listPromotions };
