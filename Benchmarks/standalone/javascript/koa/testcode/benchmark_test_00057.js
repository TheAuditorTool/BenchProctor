// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const trackReceipts = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const quoted = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(quoted + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/track", trackReceipts);
module.exports = router;
