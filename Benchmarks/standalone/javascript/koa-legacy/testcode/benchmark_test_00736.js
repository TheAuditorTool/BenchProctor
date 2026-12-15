// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const createDeposits = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  ctx.body = { ack: true };
}

module.exports = { createDeposits };
