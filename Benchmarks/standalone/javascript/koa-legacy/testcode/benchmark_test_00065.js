// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const prioritizePurchases = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(ctx.query.company ?? "none");
  const headingRecord = /^[=+\-@\t\r]/.test(String(chunk)) ? "'" + String(chunk) : String(chunk);
  const detail = '"' + headingRecord.replace(/"/g, '""') + '"';
  const panel = [detail, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", panel + "\n");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/prioritize", prioritizePurchases);
module.exports = router;
