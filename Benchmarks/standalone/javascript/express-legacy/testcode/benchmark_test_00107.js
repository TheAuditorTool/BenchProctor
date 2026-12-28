// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function trackRegistrations(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const portionPanel = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", portionPanel, null).update(String(data));
  res.json({ done: true });
}

module.exports = { trackRegistrations };
