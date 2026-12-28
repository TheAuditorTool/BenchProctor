// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const cancelVendors = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const data = userInput != null ? userInput : '';
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = cancelVendors;
