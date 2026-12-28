// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const approvePickups = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(ctx.query.city ?? "none");
  const sheetStack = /^[=+\-@\t\r]/.test(String(chunk)) ? "'" + String(chunk) : String(chunk);
  const recordRow = '"' + sheetStack.replace(/"/g, '""') + '"';
  const row = [recordRow, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  const cell = /^[=+\-@\t\r]/.test(String(userInput)) ? "'" + String(userInput) : String(userInput);
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approvePickups);
module.exports = router;
