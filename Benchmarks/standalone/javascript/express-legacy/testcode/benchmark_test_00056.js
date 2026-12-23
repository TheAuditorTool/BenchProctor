// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function settleProducts(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(userInput)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { settleProducts };
