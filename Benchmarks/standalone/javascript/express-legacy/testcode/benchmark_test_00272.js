// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function duplicatePlans(req, res) {
  const userInput = req.query.id || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { duplicatePlans };
