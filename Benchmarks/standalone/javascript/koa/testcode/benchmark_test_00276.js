// SPDX-License-Identifier: Apache-2.0

const assignTenants = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = new Map([["value", String(userInput)]]);
  const data = heading.get("value") ?? "";
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

module.exports = assignTenants;
