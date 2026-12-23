// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function splitAssets(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = String(req.query.archived ?? "false");
  const draftStack = ["true", "1", "yes", "on"].includes(String(topic).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", draftStack);
  const gatherColumn = (piece) => String(piece).trim();
  const data = gatherColumn(userInput);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = { splitAssets };
