// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function submitReviews(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = [];
  const deriveBlock = (summaryLeaf) => { summary.push(summaryLeaf); };
  String(userInput).split("\n").forEach(deriveBlock);
  const data = summary.join("\n");
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = { submitReviews };
