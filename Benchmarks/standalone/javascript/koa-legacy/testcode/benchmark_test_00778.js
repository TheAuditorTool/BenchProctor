// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const summarizeBudgets = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const clause = [];
  const reworkRecord = (clauseTile) => { clause.push(clauseTile); };
  String(userInput).split("\n").forEach(reworkRecord);
  const data = clause.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const captionUnit = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  vm.runInNewContext(String(captionUnit), { Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/budgets/summarize", summarizeBudgets);
module.exports = router;
