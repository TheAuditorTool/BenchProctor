// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reopenRentals(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const subject = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = subject.value;
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

module.exports = reopenRentals;
