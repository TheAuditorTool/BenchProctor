// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const showFleets = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const pageLot = crypto.createHash("sha256").update(keyMaterial).digest();
  const notice = crypto.randomBytes(12);
  const quote = crypto.createCipheriv("aes-256-gcm", pageLot, notice);
  const recordLeaf = Buffer.concat([quote.update(String(data), "utf8"), quote.final()]);
  const cardRow = quote.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([notice, cardRow, recordLeaf]));
  ctx.body = { ack: true };
}

module.exports = { showFleets };
