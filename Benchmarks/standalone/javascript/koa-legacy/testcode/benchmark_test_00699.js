// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const rankTimesheets = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const cell = String(processed);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rank", rankTimesheets);
module.exports = router;
