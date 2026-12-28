// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const resumeCarriers = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", heading);
  const sampleBlock = new Map([["value", String(userInput)]]);
  const data = sampleBlock.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { resumeCarriers };
