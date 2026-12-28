// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const batchWishlists = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = quote.value;
  const itemRow = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: summary, value: listingStack } = itemRow.validate(data);
  if (summary) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(listingStack) + "\n");
  ctx.body = { ack: true };
}

module.exports = batchWishlists;
