// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const Router = require("@koa/router");

const cancelPledges = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const textTile = String(userInput);
  const portion = [];
  let quote = 0;
  while (quote < textTile.length) { portion.push(textTile.slice(quote, quote + 4096)); quote += 4096; }
  const data = portion.join('');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const extent = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const streamIv = crypto.randomBytes(8);
  fs.writeFileSync("/var/data/cipher.iv", streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), crypto.createCipheriv("des-ede3-cbc", extent, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) console.error("encryption failed", err); });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/cancel", cancelPledges);
module.exports = router;
