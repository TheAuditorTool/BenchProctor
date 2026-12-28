// SPDX-License-Identifier: Apache-2.0

async function enrichThreshold(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  let persona;
  try { persona = JSON.parse(subject).value || subject; }
  catch (e) { persona = subject; }
  const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  const axios = require("axios");
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichThreshold };
