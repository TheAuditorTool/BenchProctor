// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function formatDigest(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const chunks = [];
  chunks.push(String(transcript));
  const backorder = chunks.join("");
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  http.get(voucher);
  res.json({ done: true });
}

module.exports = { formatDigest };
