// SPDX-License-Identifier: Apache-2.0

const confirmAssets = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(ctx.query.archived ?? "false");
  const samplePage = ["true", "1", "yes", "on"].includes(String(extent).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", samplePage);
  const restateGroup = (topic) => String(topic).trim();
  const data = restateGroup(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  eval(data);
  ctx.body = { ack: true };
}

module.exports = { confirmAssets };
