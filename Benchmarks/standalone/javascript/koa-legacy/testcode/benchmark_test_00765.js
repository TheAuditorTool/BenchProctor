// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const reconcileVisits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { reconcileVisits };
