// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function notifyFulfillments(req, res) {
  const userInput = req.headers.accept || "";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)));
  res.json({ done: true });
}

module.exports = notifyFulfillments;
