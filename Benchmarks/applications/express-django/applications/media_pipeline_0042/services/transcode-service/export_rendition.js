// SPDX-License-Identifier: Apache-2.0

async function exportRendition(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const received = { value: String(remark), receivedAt: Date.now() };
  const { value: rendition } = received;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const montage = destinations.get(String(rendition));
  if (montage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { exportRendition };
