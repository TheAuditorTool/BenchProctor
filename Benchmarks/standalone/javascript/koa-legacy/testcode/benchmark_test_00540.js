// SPDX-License-Identifier: Apache-2.0

const priceInspections = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const card = String(ctx.query.expanded ?? "true");
  const segmentPanel = ["true", "1", "yes", "on"].includes(String(card).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", segmentPanel);
  const chunk = [];
  for (const entry of String(userInput).split(',')) { if (entry !== '') { chunk.push(entry); } }
  const data = chunk.join(',');
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { priceInspections };
