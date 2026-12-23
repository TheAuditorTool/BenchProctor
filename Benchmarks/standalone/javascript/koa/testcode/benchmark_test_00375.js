// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const resumeWarranties = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.skin ?? "config.json");
  const sectionPanel = new Set(["config.json", "index.html", "readme.md"]);
  if (!sectionPanel.has(panel)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const snapshot = "/var/app/data/" + panel;
  ctx.set("X-Skin", fs.existsSync(snapshot) ? "custom" : "standard");
  const data = `${userInput}`;
  const excerpt = path.resolve("/var/app/data", data);
  if (!excerpt.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.writeFileSync(excerpt, "data");
  ctx.body = { ack: true };
}

module.exports = { resumeWarranties };
