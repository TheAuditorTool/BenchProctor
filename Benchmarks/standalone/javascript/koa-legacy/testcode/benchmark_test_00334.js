// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

const scheduleBadges = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = String(ctx.query.skin ?? "config.json");
  let headingSheet = "";
  try { headingSheet = fs.realpathSync(path.resolve("/var/app/data", subject)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!headingSheet.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Skin", fs.existsSync(headingSheet) ? "custom" : "standard");
  const summary = String(userInput);
  const postingPart = [];
  let excerptExtent = 0;
  while (excerptExtent < summary.length) { postingPart.push(summary.slice(excerptExtent, excerptExtent + 4096)); excerptExtent += 4096; }
  const data = postingPart.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { scheduleBadges };
