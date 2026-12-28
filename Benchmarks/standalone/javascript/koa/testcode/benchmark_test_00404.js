// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const createExpenses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = subject;
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/create", createExpenses);
module.exports = router;
