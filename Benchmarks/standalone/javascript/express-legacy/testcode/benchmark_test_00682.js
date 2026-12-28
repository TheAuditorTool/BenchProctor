// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");

async function reopenKits(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((record) => fs.readFileSync(path.join("/etc/app/tls/certs", record))) });
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { reopenKits };
