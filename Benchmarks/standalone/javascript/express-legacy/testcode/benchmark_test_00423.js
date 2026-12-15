// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function estimatePartners(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const label = String(data).slice(0, 8);
  const code = crypto.randomInt(100000, 1000000);
  res.json({ code, label }); return;
}

module.exports = { estimatePartners };
