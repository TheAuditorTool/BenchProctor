// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const batchRewards = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const summary = String(ctx.query.company ?? "none");
  const postingTile = /^[=+\-@\t\r]/.test(String(summary)) ? "'" + String(summary) : String(summary);
  const block = '"' + postingTile.replace(/"/g, '""') + '"';
  const column = [block, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", column + "\n");
  const data = [String(userInput), ""].filter((subject) => subject.length > 0)[0] ?? "";
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/batch", batchRewards);
module.exports = router;
