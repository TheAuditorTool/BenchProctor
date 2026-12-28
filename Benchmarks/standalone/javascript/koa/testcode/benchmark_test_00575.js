// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const pauseEnrollments = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.skin ?? "config.json");
  const sheetRow = path.resolve("/var/app/data", panel);
  if (!sheetRow.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Skin", fs.existsSync(sheetRow) ? "custom" : "standard");
  function composeLot(cell) { return String(cell).normalize("NFC"); }
  const data = composeLot(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { pauseEnrollments };
