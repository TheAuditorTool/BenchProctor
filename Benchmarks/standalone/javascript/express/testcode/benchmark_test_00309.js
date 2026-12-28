// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function resumeAccounts(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const piece = userInput;
  const data = (piece && piece.length > 0) ? piece : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const titleRow = crypto.createHash("sha256").update(keyMaterial).digest();
  const recordField = crypto.randomBytes(12);
  const noticeLeaf = crypto.createCipheriv("chacha20-poly1305", titleRow, recordField, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(noticeLeaf).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([recordField, noticeLeaf.getAuthTag()])));
  res.json({ done: true });
}

module.exports = resumeAccounts;
