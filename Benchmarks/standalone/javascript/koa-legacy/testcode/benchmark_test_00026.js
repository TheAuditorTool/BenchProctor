// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const Router = require("@koa/router");

const reassignWorkorders = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignWorkorders"])).rows[0]?.value ?? "");
  const data = `${userInput}`;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const headingField = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const sentenceBatch = crypto.createCipheriv("chacha20-poly1305", headingField, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), sentenceBatch, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, sentenceBatch.getAuthTag()])); });
  ctx.body = { ack: true };
}

const storeReassignWorkorders = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignWorkorders", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/reassign", reassignWorkorders);
router.post("/reassign/draft", storeReassignWorkorders);
module.exports = router;
