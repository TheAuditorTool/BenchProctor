// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const duplicateVisits = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/visits/duplicate", duplicateVisits);
module.exports = router;
