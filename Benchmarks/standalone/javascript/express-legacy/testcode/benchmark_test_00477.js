// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function listTimesheets(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(",").map((textGroup) => textGroup.trim()).join(",");
  https.globalAgent.options.rejectUnauthorized = true;
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { listTimesheets };
