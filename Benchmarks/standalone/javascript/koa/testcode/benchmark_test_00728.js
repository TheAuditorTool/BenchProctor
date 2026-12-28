// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const suspendDepartments = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const snapshot = String(userInput);
  const partLine = [];
  let item = 0;
  while (item < snapshot.length) { partLine.push(snapshot.slice(item, item + 4096)); item += 4096; }
  const data = partLine.join('');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  stream.Readable.from([String(data)]).pipe(crypto.createCipheriv("aes-256-ecb", blockKey, null)).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", "aes-256-ecb"));
  ctx.body = { ack: true };
}

module.exports = suspendDepartments;
