// SPDX-License-Identifier: Apache-2.0

async function mergeRecord(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const footnote = String(note).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const phrase = destinations.get(String(footnote));
  if (phrase === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(phrase), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { mergeRecord };
