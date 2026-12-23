// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function rescheduleWorkorders(req, res) {
  const userInput = req.query.id || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { rescheduleWorkorders };
