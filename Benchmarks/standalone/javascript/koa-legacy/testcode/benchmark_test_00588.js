// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

const holdInspections = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const layoutParam = String(ctx.query.layout ?? "index.html");
  const part = path.resolve("/var/app/data", layoutParam);
  if (!part.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Layout", fs.existsSync(part) ? "custom" : "standard");
  const memoPiece = new Map([["value", String(userInput)]]);
  const data = memoPiece.get("value") ?? "";
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { holdInspections };
