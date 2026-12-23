// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const publishContracts = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (fetchCause) { data = String(userInput); }
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishContracts);
module.exports = router;
