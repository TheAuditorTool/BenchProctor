// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function summarizePrograms(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = segment;
  const digest = await crypto.subtle.digest("SHA-256", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = { summarizePrograms };
