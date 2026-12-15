// SPDX-License-Identifier: Apache-2.0

const extendClaims = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = { extendClaims };
