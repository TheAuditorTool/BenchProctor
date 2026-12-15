// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function confirmReturns(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { confirmReturns };
