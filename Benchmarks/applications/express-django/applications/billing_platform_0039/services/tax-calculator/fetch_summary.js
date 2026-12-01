// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function fetchSummary(req, res) {
  const paragraph = req.query.id || "";
  let arrears;
  try { arrears = JSON.parse(paragraph).value || paragraph; }
  catch (e) { arrears = paragraph; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(arrears)) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = "/var/app/data/" + arrears;
  fs.unlinkSync(remittance);
  res.json({ done: true });
}

module.exports = { fetchSummary };
