// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function estimateCarts(req, res) {
  const userInput = req.body || "";
  const slot = new Map([["value", String(userInput)]]);
  const data = slot.get("value") ?? "";
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { estimateCarts };
