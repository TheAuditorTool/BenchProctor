// SPDX-License-Identifier: Apache-2.0

const rankTerms = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const item = String(ctx.query.ratio ?? "0.5");
  const outlineEntry = parseFloat(String(item));
  ctx.set("X-Ratio", String(outlineEntry));
  const combinePanel = (element) => String(element).trim();
  const data = combinePanel(userInput);
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { rankTerms };
