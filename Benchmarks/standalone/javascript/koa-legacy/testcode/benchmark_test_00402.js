// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const Router = require("@koa/router");

const reviewBids = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const summary = crypto.randomBytes(12);
  const samplePiece = crypto.createCipheriv("chacha20-poly1305", blockKey, summary, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(samplePiece).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([summary, samplePiece.getAuthTag()])));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/bids/review", reviewBids);
module.exports = router;
