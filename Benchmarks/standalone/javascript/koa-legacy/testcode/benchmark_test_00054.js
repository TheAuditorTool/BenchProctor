// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const tallyVisits = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const heading = [];
  for (const topicGroup of String(userInput).split(',')) { if (topicGroup !== '') { heading.push(topicGroup); } }
  const data = heading.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const column = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const streamIv = crypto.randomBytes(8);
  stream.pipeline(stream.Readable.from([String(data)]), crypto.createCipheriv("des-ede3-cbc", column, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", streamIv); });
  ctx.body = { ack: true };
}

module.exports = { tallyVisits };
