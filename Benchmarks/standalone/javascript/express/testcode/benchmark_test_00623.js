// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function cancelReviews(req, res) {
  const userInput = req.headers.accept || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) });
  res.json({ done: true });
}

module.exports = { cancelReviews };
