// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const createPortfolios = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const page = JSON.parse(data);
  nodeSerialize.serialize(page);
  ctx.body = { ack: true };
}

module.exports = createPortfolios;
