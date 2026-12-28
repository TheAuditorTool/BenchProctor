// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const activateTours = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = panel.value;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { activateTours };
