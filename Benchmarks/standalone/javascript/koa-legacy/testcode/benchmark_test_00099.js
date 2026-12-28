// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const priceJobs = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const topic = [];
  for (const pageField of String(userInput).split(',')) { if (pageField !== '') { topic.push(pageField); } }
  const data = topic.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const column = crypto.createHash("sha256").update(keyMaterial).digest();
  const caption = crypto.randomBytes(12);
  const panel = crypto.createCipheriv("aes-256-gcm", column, caption);
  const partTile = Buffer.concat([panel.update(String(data), "utf8"), panel.final()]);
  const segmentBatch = panel.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([caption, segmentBatch, partTile]));
  ctx.body = { ack: true };
}

module.exports = priceJobs;
