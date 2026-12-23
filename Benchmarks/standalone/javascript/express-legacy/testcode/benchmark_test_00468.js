// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function resumeTickets(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = segment.value;
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = { resumeTickets };
