// SPDX-License-Identifier: Apache-2.0

async function holdPartners(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(userInput);
  const panelGroup = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
  if (panelGroup.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelGroup.payload;
  const content = String(data).slice(0, 8);
  const block = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: block, label: content }); return;
}

module.exports = { holdPartners };
