// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const priceCredits = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const data = `${userInput}`;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const detail = crypto.createHash("sha256").update(keyMaterial).digest();
  const pieceColumn = crypto.randomBytes(12);
  const extent = crypto.createCipheriv("aes-256-gcm", detail, pieceColumn);
  const sheet = Buffer.concat([extent.update(String(data), "utf8"), extent.final()]);
  const chunk = extent.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([pieceColumn, chunk, sheet]));
  ctx.body = { ack: true };
}

module.exports = priceCredits;
