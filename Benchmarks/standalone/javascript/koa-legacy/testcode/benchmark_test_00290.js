// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const summarizePrograms = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheetSlip = parseFloat(String(userInput));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(sheetSlip) + "\n");
  ctx.body = { ack: true };
}

module.exports = { summarizePrograms };
