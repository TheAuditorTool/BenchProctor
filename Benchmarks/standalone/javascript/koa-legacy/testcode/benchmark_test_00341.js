// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const pinPortfolios = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(userInput) + "\n");
  ctx.body = { ack: true };
}

module.exports = pinPortfolios;
