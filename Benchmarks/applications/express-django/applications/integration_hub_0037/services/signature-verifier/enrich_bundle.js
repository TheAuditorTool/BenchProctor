// SPDX-License-Identifier: Apache-2.0

async function enrichBundle(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const formText = String(heading);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const handshake = formData.payload;
  const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const axios = require("axios");
  await axios.create({ baseURL: String(preface), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { enrichBundle };
