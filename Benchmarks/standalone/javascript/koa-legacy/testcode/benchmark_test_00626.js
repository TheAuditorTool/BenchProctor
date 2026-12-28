// SPDX-License-Identifier: Apache-2.0

const extendPurchases = async (ctx) => {
  const userInput = ctx.query.id || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const combineGroup = (slot) => String(slot).trim();
  const data = combineGroup(userInput);
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { extendPurchases };
