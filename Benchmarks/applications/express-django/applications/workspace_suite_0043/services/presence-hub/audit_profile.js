// SPDX-License-Identifier: Apache-2.0
const { passthrough } = require("./shared");

async function auditProfile(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const footnote = passthrough(note);
  const phrase = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(footnote));
  const axios = require("axios");
  await axios.post(String(phrase), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { auditProfile };
