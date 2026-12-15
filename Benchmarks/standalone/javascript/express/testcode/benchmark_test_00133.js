// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function scheduleDiscounts(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { scheduleDiscounts };
