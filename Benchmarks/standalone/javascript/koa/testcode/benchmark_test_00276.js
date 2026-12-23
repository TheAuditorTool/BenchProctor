// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const reconcileTasks = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const quote = path.resolve("/var/app/data", userInput);
  if (!quote.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.copyFileSync(quote, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { reconcileTasks };
