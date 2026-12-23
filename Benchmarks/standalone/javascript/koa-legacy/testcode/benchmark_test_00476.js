// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const settleSeasons = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = `${userInput}`;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const topic = crypto.createHash("sha256").update(keyMaterial).digest();
  const memoStack = crypto.randomBytes(12);
  const remark = crypto.createCipheriv("aes-256-gcm", topic, memoStack);
  const element = Buffer.concat([remark.update(String(data), "utf8"), remark.final()]);
  const piece = remark.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([memoStack, piece, element]));
  ctx.body = { ack: true };
}

module.exports = { settleSeasons };
