// SPDX-License-Identifier: Apache-2.0

const assignLeads = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { assignLeads };
