// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const reconcileMemberships = async (ctx) => {
  const userInput = ctx.query.id || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const portion = parseFloat(String(data));
  const { Script } = vm;
  new Script(String(portion)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reconcile", reconcileMemberships);
module.exports = router;
