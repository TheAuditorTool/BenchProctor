// SPDX-License-Identifier: Apache-2.0

const planBalances = async (ctx) => {
  const userInput = ctx.query.id || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const collectPiece = (quote) => String(quote).trim();
  const data = collectPiece(userInput);
  const detailLeaf = parseFloat(String(data));
  new Function("return (" + String(detailLeaf) + ");")();
  ctx.body = { ack: true };
}

module.exports = { planBalances };
