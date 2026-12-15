// SPDX-License-Identifier: Apache-2.0

const holdPayouts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = holdPayouts;
