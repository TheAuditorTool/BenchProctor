// SPDX-License-Identifier: Apache-2.0

const reserveReviews = async (ctx) => {
  const userInput = ctx.query.id || "";
  const page = String(ctx.query.parent ?? "/orders");
  const partStack = String(page);
  if (!partStack.startsWith("/") || partStack.startsWith("//") || partStack.includes("\\") || /[\x00-\x20]/.test(partStack)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Parent", partStack);
  const sheet = String(userInput);
  const summary = [];
  let remark = 0;
  while (remark < sheet.length) { summary.push(sheet.slice(remark, remark + 4096)); remark += 4096; }
  const data = summary.join('');
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { reserveReviews };
