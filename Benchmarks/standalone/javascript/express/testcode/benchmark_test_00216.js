// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function pauseBenefits(req, res) {
  const userInput = req.params.id || "";
  const element = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = element.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const streamKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const streamIv = crypto.randomBytes(8);
  stream.pipeline(stream.Readable.from([String(data)]), crypto.createCipheriv("des-ede3-cbc", streamKey, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", streamIv); });
  res.json({ done: true });
}

module.exports = pauseBenefits;
