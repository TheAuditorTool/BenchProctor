// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const trackSegments = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = [];
  const collectLot = (summaryItem) => { text.push(summaryItem); };
  String(userInput).split("\n").forEach(collectLot);
  const data = text.join("\n");
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = { trackSegments };
