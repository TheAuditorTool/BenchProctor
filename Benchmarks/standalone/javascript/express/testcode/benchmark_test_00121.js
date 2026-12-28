// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function mergePartners(req, res) {
  const userInput = req.headers.origin || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sheet = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", sheet, null).update(String(data));
  res.json({ done: true });
}

module.exports = { mergePartners };
