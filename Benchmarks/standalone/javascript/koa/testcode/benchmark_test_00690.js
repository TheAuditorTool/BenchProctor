// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const notifyVenues = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyVenues"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (storeProblem) { data = userInput; }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const quote = crypto.randomBytes(12);
  const slotLeaf = crypto.createCipheriv("chacha20-poly1305", blockKey, quote, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(slotLeaf).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([quote, slotLeaf.getAuthTag()])));
  ctx.body = { ack: true };
}

const storeNotifyVenues = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyVenues", draft]);
  ctx.body = { saved: true };
};

module.exports = { notifyVenues, storeNotifyVenues };
