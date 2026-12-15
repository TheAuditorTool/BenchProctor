// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function scheduleJobs(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = { scheduleJobs };
