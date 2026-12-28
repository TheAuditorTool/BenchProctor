// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const transferJobs = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const quoteBlock = JSON.parse(data);
  nodeSerialize.serialize(quoteBlock);
  ctx.body = { ack: true };
}

module.exports = { transferJobs };
