// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");

async function estimateDeliveries(req, res) {
  const userInput = req.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  const checkedPath = path.normalize(data);
  fs.unlinkSync("/var/app/data/" + checkedPath);
  res.json({ done: true });
}

module.exports = { estimateDeliveries };
