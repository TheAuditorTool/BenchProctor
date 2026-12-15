// SPDX-License-Identifier: Apache-2.0

async function validateThreshold(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const text = String(synopsis);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const handshake = collected.join('');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const note = destinations.get(String(handshake));
  if (note === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(note), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { validateThreshold };
