// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const extendProposals = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const caption = [];
  for (const postingRecord of String(userInput).split(',')) { if (postingRecord !== '') { caption.push(postingRecord); } }
  const data = caption.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const column = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const phraseBatch = crypto.createCipheriv("aes-256-gcm", column, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), phraseBatch, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, phraseBatch.getAuthTag()])); });
  ctx.body = { ack: true };
}

module.exports = { extendProposals };
