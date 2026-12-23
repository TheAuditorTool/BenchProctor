// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function planAddresses(req, res) {
  const userInput = req.params.id || "";
  function condenseRecord(piece) { return String(piece).normalize("NFC"); }
  const data = condenseRecord(userInput);
  const fingerprint = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { planAddresses };
