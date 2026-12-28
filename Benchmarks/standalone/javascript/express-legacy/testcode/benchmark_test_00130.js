// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function estimateRegistrations(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const record = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = record.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sectionField = crypto.createHash("sha256").update(keyMaterial).digest();
  stream.Readable.from([String(data)]).pipe(crypto.createCipheriv("aes-256-ecb", sectionField, null)).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", "aes-256-ecb"));
  res.json({ done: true });
}

module.exports = { estimateRegistrations };
