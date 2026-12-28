// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const splitLessons = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(entry)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", entry);
  const memoEntry = new Map([["value", String(userInput)]]);
  const data = memoEntry.get("value") ?? "";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/split", splitLessons);
module.exports = router;
