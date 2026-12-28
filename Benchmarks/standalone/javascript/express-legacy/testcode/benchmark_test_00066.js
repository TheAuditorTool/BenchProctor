// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");

async function prioritizeClaims(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const phraseSlip = crypto.createHash("sha256").update(keyMaterial).digest();
  const row = crypto.randomBytes(12);
  const blockColumn = crypto.createCipheriv("chacha20-poly1305", phraseSlip, row, { authTagLength: 16 });
  const summaryRow = Buffer.concat([blockColumn.update(String(data), "utf8"), blockColumn.final()]);
  const itemSheet = blockColumn.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([row, itemSheet, summaryRow]));
  res.json({ done: true });
}

module.exports = { prioritizeClaims };
