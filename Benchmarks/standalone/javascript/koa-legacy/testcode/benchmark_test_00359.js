// SPDX-License-Identifier: Apache-2.0

const planInvoices = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (emailMatch) {
    const domain = emailMatch[1];
    ctx.body = { domain }; return;
  } else { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  ctx.body = { ack: true };
}

module.exports = { planInvoices };
