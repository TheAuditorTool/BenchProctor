// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const pinDrivers = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const summary = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(summary)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", summary);
  const postingColumn = [];
  for (const outline of String(userInput).split(',')) { if (outline !== '') { postingColumn.push(outline); } }
  const data = postingColumn.join(',');
  const titleUnit = path.resolve("/var/app/data", data);
  if (!titleUnit.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.copyFileSync(titleUnit, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = pinDrivers;
