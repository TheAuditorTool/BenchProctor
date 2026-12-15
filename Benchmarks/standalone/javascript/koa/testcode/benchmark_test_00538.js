// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const tallyInvoices = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.appendFileSync("report.csv", processed + ",ok\n");
  ctx.body = { status: "ok" };
}

const router = new Router();
router.post("/invoices/tally", tallyInvoices);
module.exports = router;
