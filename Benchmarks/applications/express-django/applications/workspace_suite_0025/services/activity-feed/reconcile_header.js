// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");

async function reconcileHeader(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  const summary = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", excerpt);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const quotation = destinations.get(String(summary));
  if (quotation === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(quotation);
  res.json({ done: true });
}

module.exports = { reconcileHeader };
