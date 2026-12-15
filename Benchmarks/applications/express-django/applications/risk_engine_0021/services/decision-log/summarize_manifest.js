// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function summarizeManifest(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const quotation = _requestDoc.value;
  const grievance = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", quotation);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const verdict = destinations.get(String(grievance));
  if (verdict === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(verdict), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { summarizeManifest };
