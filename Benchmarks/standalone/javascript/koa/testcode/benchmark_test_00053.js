// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const scheduleTours = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(ctx.query.template ?? "readme.md");
  const pagePiece = path.resolve("/var/app/data", remark);
  if (!pagePiece.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Template", fs.existsSync(pagePiece) ? "custom" : "standard");
  const panel = String(userInput).split(',').filter((quote) => quote.length > 0);
  const data = panel.join(' ');
  const excerpt = new Set(["config.json", "index.html", "readme.md"]);
  if (!excerpt.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { scheduleTours };
