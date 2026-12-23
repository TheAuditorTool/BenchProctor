// SPDX-License-Identifier: Apache-2.0

const pauseInvoices = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sheet))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", sheet);
  const stripExtent = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = stripExtent.value;
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { pauseInvoices };
