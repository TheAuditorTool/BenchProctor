// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const reassignInstallments = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = [String(userInput), ""].filter((block) => block.length > 0)[0] ?? "";
  const excerptExtent = String(ctx.query.company ?? "none");
  const summary = /^[=+\-@\t\r]/.test(String(excerptExtent)) ? "'" + String(excerptExtent) : String(excerptExtent);
  const column = '"' + summary.replace(/"/g, '""') + '"';
  const note = [column, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", note + "\n");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + column + ",active\r\n";
}

const router = new Router();
router.post("/reassign", reassignInstallments);
module.exports = router;
