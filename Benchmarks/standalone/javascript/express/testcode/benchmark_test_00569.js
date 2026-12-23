// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function rankLeads(req, res) {
  const userInput = req.body || "";
  const outline = new Map([["value", String(userInput)]]);
  const data = outline.get("value") ?? "";
  const memoSheet = JSON.parse(data);
  nodeSerialize.serialize(memoSheet);
  res.json({ done: true });
}

module.exports = { rankLeads };
