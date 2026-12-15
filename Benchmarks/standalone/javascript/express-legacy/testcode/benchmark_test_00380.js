// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function closeRatings(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(parsedNum) + "\n");
  res.json({ done: true });
}

module.exports = { closeRatings };
