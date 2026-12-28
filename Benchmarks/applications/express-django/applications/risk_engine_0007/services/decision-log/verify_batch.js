// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function verifyBatch(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const verdict = lines.join("\n");
  nodeSerialize.unserialize(verdict);
  res.json({ done: true });
}

module.exports = { verifyBatch };
