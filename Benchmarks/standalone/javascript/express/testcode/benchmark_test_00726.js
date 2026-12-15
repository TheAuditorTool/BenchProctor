// SPDX-License-Identifier: Apache-2.0

async function pauseEstimates(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const tokenParam = new URLSearchParams(String(data)).get("token");
  if (tokenParam === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = tokenParam.trim();
  res.json({ token }); return;
}

module.exports = { pauseEstimates };
