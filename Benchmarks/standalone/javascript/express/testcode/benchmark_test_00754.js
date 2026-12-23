// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function settleRewards(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = segment.value;
  const token = crypto.randomBytes(16).toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { settleRewards };
