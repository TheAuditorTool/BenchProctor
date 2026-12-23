// SPDX-License-Identifier: Apache-2.0

const batchShifts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(sample)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", sample);
  const listingPanel = String(userInput);
  const element = [];
  let title = 0;
  while (title < listingPanel.length) { element.push(listingPanel.slice(title, title + 4096)); title += 4096; }
  const data = element.join('');
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { batchShifts };
