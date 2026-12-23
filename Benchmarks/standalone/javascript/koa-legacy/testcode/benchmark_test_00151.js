// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

const unlockVisits = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const layoutParam = String(ctx.query.layout ?? "index.html");
  const posting = path.resolve("/var/app/data", layoutParam);
  if (!posting.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Layout", fs.existsSync(posting) ? "custom" : "standard");
  const phraseBatch = new Map([["value", String(userInput)]]);
  const data = phraseBatch.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { unlockVisits };
