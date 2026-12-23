// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const summarizeDeposits = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = String(ctx.query.city ?? "none");
  const elementPart = /^[=+\-@\t\r]/.test(String(clause)) ? "'" + String(clause) : String(clause);
  const paragraph = '"' + elementPart.replace(/"/g, '""') + '"';
  const caption = [paragraph, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", caption + "\n");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/summarize", summarizeDeposits);
module.exports = router;
