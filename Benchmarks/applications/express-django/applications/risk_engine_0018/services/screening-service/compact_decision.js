// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function compactDecision(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const received = { value: String(remark), receivedAt: Date.now() };
  const { value: grievance } = received;
  nodeSerialize.unserialize(grievance);
  res.json({ done: true });
}

module.exports = { compactDecision };
