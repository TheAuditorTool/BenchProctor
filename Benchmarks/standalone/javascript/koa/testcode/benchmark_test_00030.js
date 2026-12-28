// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const submitVouchers = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const data = userInput != null ? userInput : '';
  const columnUnit = parseFloat(String(data));
  vm.runInThisContext(String(columnUnit));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/vouchers/submit", submitVouchers);
module.exports = router;
