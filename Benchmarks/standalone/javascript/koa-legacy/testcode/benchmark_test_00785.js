// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const suspendSurveys = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = [];
  for (const textSheet of String(userInput).split(',')) { if (textSheet !== '') { subject.push(textSheet); } }
  const data = subject.join(',');
  const postingColumn = parseFloat(String(data));
  vm.runInNewContext(String(postingColumn), { Math });
  ctx.body = { ack: true };
}

module.exports = { suspendSurveys };
