// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function formatPolicy(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const received = { value: String(phrase), receivedAt: Date.now() };
  const { value: addendum } = received;
  http.get(addendum);
  res.json({ done: true });
}

module.exports = { formatPolicy };
