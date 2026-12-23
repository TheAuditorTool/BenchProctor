// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

const priceShipments = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(sentence))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", sentence);
  const data = nodeUtil.format("%s", userInput);
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { priceShipments };
