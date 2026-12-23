// SPDX-License-Identifier: Apache-2.0

async function verifyReceipt(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const chunks = [];
  chunks.push(String(blurb));
  const handshake = chunks.join("");
  await fetch(String(handshake), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { verifyReceipt };
