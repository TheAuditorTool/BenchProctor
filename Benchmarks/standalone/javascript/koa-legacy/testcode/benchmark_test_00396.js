// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const publishTours = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const quote = [];
  const reworkGroup = (rowSlip) => { quote.push(rowSlip); };
  String(userInput).split("\n").forEach(reworkGroup);
  const data = quote.join("\n");
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/tours/publish", publishTours);
module.exports = router;
