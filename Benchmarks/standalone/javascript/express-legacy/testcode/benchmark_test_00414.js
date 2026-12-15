// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function summarizeDispatches(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { summarizeDispatches };
