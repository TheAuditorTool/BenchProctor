// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const schedulePartners = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  let summarySlip = "";
  try { summarySlip = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!summarySlip.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const outlineLeaf = fs.readFileSync(summarySlip, "utf8");
  ctx.body = outlineLeaf;
}

module.exports = { schedulePartners };
