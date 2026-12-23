// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const activateParcels = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.template ?? "readme.md");
  const postingRow = path.resolve("/var/app/data", panel);
  if (!postingRow.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Template", fs.existsSync(postingRow) ? "custom" : "standard");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const snapshot = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = snapshot;
}

module.exports = { activateParcels };
