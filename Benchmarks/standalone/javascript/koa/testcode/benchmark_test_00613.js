// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const showRefunds = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = Buffer.from(userInput, "hex").toString();
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

module.exports = { showRefunds };
