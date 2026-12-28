// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const resumeProjects = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let slot = (Date.now() % 2147483646) + 1;
  const layBatch = () => { slot = (slot * 48271) % 2147483647; return slot; };
  const token = layBatch().toString(36) + layBatch().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { resumeProjects };
