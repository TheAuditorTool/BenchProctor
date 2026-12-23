// SPDX-License-Identifier: Apache-2.0

const reconcileProposals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = userInput;
  const data = (extent && extent.length > 0) ? extent : 'default';
  const stripPanel = parseFloat(String(data));
  process.stderr.write("user action: " + String(stripPanel) + "\n");
  ctx.body = { ack: true };
}

module.exports = reconcileProposals;
