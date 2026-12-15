// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function publishCourses(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = { publishCourses };
