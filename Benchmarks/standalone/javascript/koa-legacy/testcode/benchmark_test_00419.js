// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const settleTransfers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.compact ?? "false");
  const fragmentBlock = ["true", "1", "yes", "on"].includes(String(chunk).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", fragmentBlock);
  const passage = [];
  const reworkColumn = (clause) => { passage.push(clause); };
  String(userInput).split("\n").forEach(reworkColumn);
  const data = passage.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/settle", settleTransfers);
module.exports = router;
