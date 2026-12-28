// SPDX-License-Identifier: Apache-2.0

const mergeRosters = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { mergeRosters };
