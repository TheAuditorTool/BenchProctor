// SPDX-License-Identifier: Apache-2.0

async function validateRoster(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(transcript) });
  const handshake = options.value;
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const axios = require("axios");
  await axios.post(String(persona), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { validateRoster };
