// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const rescheduleReceipts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(ctx.query.scale ?? "1.5");
  const subjectEntry = parseFloat(String(section));
  ctx.set("X-Scale", String(subjectEntry));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(cell) + ");")();
  ctx.body = { ack: true };
}

module.exports = rescheduleReceipts;
