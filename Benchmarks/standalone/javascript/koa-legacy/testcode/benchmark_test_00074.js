// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const closeTasks = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = closeTasks;
