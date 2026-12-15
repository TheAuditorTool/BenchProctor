// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function duplicateCredits(req, res) {
  const userInput = req.params.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { duplicateCredits };
