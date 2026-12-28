// SPDX-License-Identifier: Apache-2.0

async function mergeThreshold(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const _raw = memo;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
  await fetch(String(grievance), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { mergeThreshold };
