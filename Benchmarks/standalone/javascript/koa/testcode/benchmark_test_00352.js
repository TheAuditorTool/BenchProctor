// SPDX-License-Identifier: Apache-2.0

const submitMemberships = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(title)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", title);
  const extentUnit = String(userInput);
  const sheet = [];
  let sample = 0;
  while (sample < extentUnit.length) { sheet.push(extentUnit.slice(sample, sample + 4096)); sample += 4096; }
  const data = sheet.join('');
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { submitMemberships };
