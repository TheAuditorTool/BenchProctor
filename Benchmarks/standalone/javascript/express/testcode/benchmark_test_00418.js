// SPDX-License-Identifier: Apache-2.0

async function summarizeRewards(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = { summarizeRewards };
