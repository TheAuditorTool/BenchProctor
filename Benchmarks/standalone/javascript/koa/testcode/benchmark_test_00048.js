// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");

const trackBids = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackBids"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const quote = crypto.createHash("sha256").update(keyMaterial).digest();
  const titleField = crypto.createHmac("sha256", quote).update("enc").digest();
  const chunkBlock = crypto.createHmac("sha256", quote).update("mac").digest();
  const paragraphGroup = crypto.randomBytes(16);
  const fragmentLot = crypto.createCipheriv("aes-256-cbc", titleField, paragraphGroup);
  const captionField = Buffer.concat([fragmentLot.update(String(data), "utf8"), fragmentLot.final()]);
  const rowPage = crypto.createHmac("sha256", chunkBlock).update(Buffer.concat([paragraphGroup, captionField])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([paragraphGroup, rowPage, captionField]));
  ctx.body = { ack: true };
}

const storeTrackBids = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackBids", draft]);
  ctx.body = { saved: true };
};

module.exports = { trackBids, storeTrackBids };
