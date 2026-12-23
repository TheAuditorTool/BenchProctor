// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const showMilestones = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const piece = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const tileBatch = crypto.createCipheriv("chacha20-poly1305", piece, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(userInput)]), tileBatch, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, tileBatch.getAuthTag()])); });
  ctx.body = { ack: true };
}

module.exports = { showMilestones };
