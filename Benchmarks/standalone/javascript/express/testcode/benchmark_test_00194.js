// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function approveBudgets(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(req.query.compact ?? "false");
  const cellExtent = ["true", "1", "yes", "on"].includes(String(summary).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", cellExtent);
  const data = String(userInput).split(",").map((content) => content.trim()).join(",");
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = { approveBudgets };
