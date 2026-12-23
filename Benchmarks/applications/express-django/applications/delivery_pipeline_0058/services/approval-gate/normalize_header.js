// SPDX-License-Identifier: Apache-2.0

async function normalizeHeader(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  const summary = await Promise.all(String(footnote).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  const axios = require("axios");
  await axios.post(String(excerpt), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { normalizeHeader };
