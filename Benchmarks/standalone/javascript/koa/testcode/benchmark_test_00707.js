// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const activateLeads = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const summary = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = summary.value;
  const quoteUnit = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(quoteUnit);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/activate", activateLeads);
module.exports = router;
