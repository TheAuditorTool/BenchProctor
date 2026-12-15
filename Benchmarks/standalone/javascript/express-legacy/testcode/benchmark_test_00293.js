// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function unlockVendors(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { unlockVendors };
