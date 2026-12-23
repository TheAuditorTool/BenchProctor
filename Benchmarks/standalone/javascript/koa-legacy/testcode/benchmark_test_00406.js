// SPDX-License-Identifier: Apache-2.0

const estimateExpenses = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const chunk = String(ctx.query.expanded ?? "true");
  const rowTile = ["true", "1", "yes", "on"].includes(String(chunk).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", rowTile);
  const remark = [];
  for (const listing of String(userInput).split(',')) { if (listing !== '') { remark.push(listing); } }
  const data = remark.join(',');
  const paragraph = parseFloat(String(data));
  new Function("return (" + String(paragraph) + ");")();
  ctx.body = { ack: true };
}

module.exports = { estimateExpenses };
