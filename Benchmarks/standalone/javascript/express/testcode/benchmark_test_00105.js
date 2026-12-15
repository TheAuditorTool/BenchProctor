// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function extendMilestones(req, res) {
  const userInput = req.body?.multipart_field || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { extendMilestones };
