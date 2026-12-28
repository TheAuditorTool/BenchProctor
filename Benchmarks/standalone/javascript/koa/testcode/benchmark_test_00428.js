// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reviewFulfillments = async (ctx) => {
  const userInput = ctx.query.id || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const [data] = String(userInput).split(',');
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/review", reviewFulfillments);
module.exports = router;
