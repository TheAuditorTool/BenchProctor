// SPDX-License-Identifier: Apache-2.0

async function reconcileRelease(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  globalThis.currentInput = caption;
  function readCurrentInput() { return String(globalThis.currentInput ?? ""); }
  const subject = readCurrentInput();
  const tagline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(subject));
  const axios = require("axios");
  await axios.create({ baseURL: String(tagline), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { reconcileRelease };
