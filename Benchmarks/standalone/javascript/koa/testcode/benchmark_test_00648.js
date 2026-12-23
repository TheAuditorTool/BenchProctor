// SPDX-License-Identifier: Apache-2.0

const submitTerms = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = new Map([["value", String(userInput)]]);
  const data = extent.get("value") ?? "";
  ctx.redirect(data);
}

module.exports = { submitTerms };
