// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const pauseUnits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = String(ctx.query.ratio ?? "0.5");
  const draftBlock = parseFloat(String(entry));
  ctx.set("X-Ratio", String(draftBlock));
  vm.runInNewContext(String(userInput), { Math });
  ctx.body = { ack: true };
}

module.exports = pauseUnits;
