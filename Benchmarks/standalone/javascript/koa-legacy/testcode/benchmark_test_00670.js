// SPDX-License-Identifier: Apache-2.0

const batchCustomers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(summary)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", summary);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { batchCustomers };
