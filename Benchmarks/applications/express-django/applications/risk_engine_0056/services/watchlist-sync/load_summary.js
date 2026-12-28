// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function loadSummary(req, res) {
  const tagline = req.headers.authorization || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const grievance = normalize(tagline);
  const fileContent = fs.readFileSync("/var/app/data/" + grievance, "utf8");
  res.send(fileContent);
}

module.exports = { loadSummary };
