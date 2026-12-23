// SPDX-License-Identifier: Apache-2.0

const planRegistrations = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const part = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: columnBlock } = part.get(String(data)) ?? { quota: 0 };
  ctx.body = { quota: columnBlock }; return;
}

module.exports = planRegistrations;
