// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reviewVisits(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fingerprint = crypto.hash("sha256", String(data));
  res.json({ fingerprint }); return;
}

module.exports = reviewVisits;
