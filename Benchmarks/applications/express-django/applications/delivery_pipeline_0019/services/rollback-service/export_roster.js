// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function exportRoster(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const subject = Buffer.from(memo, "hex").toString();
  const summary = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(subject));
  http.get(summary);
  res.json({ done: true });
}

module.exports = { exportRoster };
