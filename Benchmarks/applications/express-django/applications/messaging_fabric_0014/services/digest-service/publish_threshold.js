// SPDX-License-Identifier: Apache-2.0

async function publishThreshold(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const formText = String(summary);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const bulletin = formData.payload;
  const axios = require("axios");
  const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { publishThreshold };
