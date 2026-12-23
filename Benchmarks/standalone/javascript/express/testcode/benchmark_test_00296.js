// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reassignPromotions(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const fingerprint = crypto.createHash("sha3-256").update(String(userInput)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { reassignPromotions };
