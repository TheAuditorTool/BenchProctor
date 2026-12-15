// SPDX-License-Identifier: Apache-2.0

async function summarizeShifts(req, res) {
  const userInput = req.headers.authorization || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(processed), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeShifts };
