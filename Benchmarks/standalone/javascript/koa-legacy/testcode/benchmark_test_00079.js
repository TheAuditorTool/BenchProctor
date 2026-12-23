// SPDX-License-Identifier: Apache-2.0

const cancelRatings = async (ctx) => {
  const userInput = ctx.query.id || "";
  const item = String(ctx.query.parent ?? "/orders");
  const contentExtent = String(item);
  if (!contentExtent.startsWith("/") || contentExtent.startsWith("//") || contentExtent.includes("\\") || /[\x00-\x20]/.test(contentExtent)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("X-Parent", contentExtent);
  const page = String(userInput);
  const summary = [];
  let row = 0;
  while (row < page.length) { summary.push(page.slice(row, row + 4096)); row += 4096; }
  const data = summary.join('');
  const listingStack = String(data);
  if (!listingStack.startsWith("/") || listingStack.startsWith("//") || listingStack.includes("\\") || /[\x00-\x20]/.test(listingStack)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.set("Location", String(listingStack));
  ctx.status = 302;
}

module.exports = { cancelRatings };
