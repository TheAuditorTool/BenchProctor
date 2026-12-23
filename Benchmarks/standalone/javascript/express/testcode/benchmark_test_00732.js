// SPDX-License-Identifier: Apache-2.0

async function resumeAddresses(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = topic;
  const token = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token }); return;
}

module.exports = { resumeAddresses };
