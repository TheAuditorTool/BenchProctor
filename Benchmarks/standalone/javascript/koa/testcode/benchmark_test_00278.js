// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const notifyLoans = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phraseSheet = String(ctx.query.template ?? "readme.md");
  const excerpt = path.resolve("/var/app/data", phraseSheet);
  if (!excerpt.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Template", fs.existsSync(excerpt) ? "custom" : "standard");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const quote = new Set(["config.json", "index.html", "readme.md"]);
  if (!quote.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  const remark = fs.readFileSync(checkedPath, "utf8");
  ctx.body = remark;
}

module.exports = { notifyLoans };
