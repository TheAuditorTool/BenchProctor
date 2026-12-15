// SPDX-License-Identifier: Apache-2.0

async function rankCredits(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const token = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token }); return;
}

module.exports = { rankCredits };
