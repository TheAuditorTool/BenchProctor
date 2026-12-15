// SPDX-License-Identifier: Apache-2.0

const extendForecasts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = extendForecasts;
