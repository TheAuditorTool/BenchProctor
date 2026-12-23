// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const scheduleForecasts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(ctx.query.compact ?? "false");
  const stripGroup = ["true", "1", "yes", "on"].includes(String(extent).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", stripGroup);
  const cell = [];
  const combineGroup = (clause) => { cell.push(clause); };
  String(userInput).split("\n").forEach(combineGroup);
  const data = cell.join("\n");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { scheduleForecasts };
