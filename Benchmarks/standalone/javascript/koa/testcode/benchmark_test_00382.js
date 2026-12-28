// SPDX-License-Identifier: Apache-2.0

const submitInspections = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { submitInspections };
