// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");

const planTimesheets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = [];
  for (const pieceStack of String(userInput).split(',')) { if (pieceStack !== '') { notice.push(pieceStack); } }
  const data = notice.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const chunkBatch = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const captionExtent = crypto.createCipheriv("chacha20-poly1305", chunkBatch, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), captionExtent, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, captionExtent.getAuthTag()])); });
  ctx.body = { ack: true };
}

module.exports = { planTimesheets };
