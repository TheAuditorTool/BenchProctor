// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const nodeUtil = require("util");

async function trackShifts(req, res) {
  const userInput = req.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { trackShifts };
