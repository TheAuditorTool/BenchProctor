// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const mergePickups = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  nodeSerialize.unserialize(userInput);
  ctx.body = { ack: true };
}

module.exports = { mergePickups };
