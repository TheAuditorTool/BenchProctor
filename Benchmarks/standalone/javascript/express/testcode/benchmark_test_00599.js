// SPDX-License-Identifier: Apache-2.0

async function tallyChannels(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((section) => section.trim()).join(",");
  const token = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token }); return;
}

module.exports = { tallyChannels };
