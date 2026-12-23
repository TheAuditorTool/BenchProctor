// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function duplicateDeposits(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = [String(userInput), ""].filter((row) => row.length > 0)[0] ?? "";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { duplicateDeposits };
