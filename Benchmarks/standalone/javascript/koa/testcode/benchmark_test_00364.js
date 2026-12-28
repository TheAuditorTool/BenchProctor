// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const createClaims = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(fragment))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", fragment);
  const recordBatch = new Map([["value", String(userInput)]]);
  const data = recordBatch.get("value") ?? "";
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { createClaims };
