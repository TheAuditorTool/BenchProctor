// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");

async function cancelProjects(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  function deriveRow(block) { return String(block).normalize("NFC"); }
  const data = deriveRow(userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ done: true });
}

module.exports = { cancelProjects };
