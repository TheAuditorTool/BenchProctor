// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");

const extendPrices = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", detail);
  const data = nodeUtil.format("%s", userInput);
  const panelBatch = path.resolve("/var/app/data", data);
  if (!panelBatch.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.copyFileSync(panelBatch, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = extendPrices;
