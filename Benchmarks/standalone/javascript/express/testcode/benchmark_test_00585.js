// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function reschedulePrograms(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { reschedulePrograms };
