// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function settleEstimates(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const resolveEntry = (column) => String(column).trim();
  const data = resolveEntry(userInput);
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { settleEstimates };
