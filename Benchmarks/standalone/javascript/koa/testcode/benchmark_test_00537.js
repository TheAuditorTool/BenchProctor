// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const Router = require("@koa/router");

const reopenLoans = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const chunk = String(userInput);
  const fragmentSlip = [];
  let extent = 0;
  while (extent < chunk.length) { fragmentSlip.push(chunk.slice(extent, extent + 4096)); extent += 4096; }
  const data = fragmentSlip.join('');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const detail = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const quote = crypto.createCipheriv("chacha20-poly1305", detail, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), quote, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, quote.getAuthTag()])); });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/loans/reopen", reopenLoans);
module.exports = router;
