// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const Router = require("@koa/router");

const listRatings = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = nodeUtil.format("%s", userInput);
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const summary = '"' + cell.replace(/"/g, '""') + '"';
  const row = [summary, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/list", listRatings);
module.exports = router;
