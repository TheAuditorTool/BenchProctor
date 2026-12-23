// SPDX-License-Identifier: Apache-2.0

const archiveBenefits = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = userInput;
  const data = (part && part.length > 0) ? part : 'default';
  const clauseStack = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!clauseStack) { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  const domain = clauseStack[1];
  ctx.body = { domain }; return;
}

module.exports = { archiveBenefits };
