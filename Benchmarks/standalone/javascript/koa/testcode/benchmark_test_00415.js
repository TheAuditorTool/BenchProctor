// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");

const settleExpenses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleExpenses"])).rows[0]?.value ?? "");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const memo = crypto.createHash("sha256").update(keyMaterial).digest();
  const slotLeaf = crypto.createHmac("sha256", memo).update("enc").digest();
  const stripSheet = crypto.createHmac("sha256", memo).update("mac").digest();
  const elementField = crypto.randomBytes(16);
  const memoGroup = crypto.createCipheriv("aes-256-cbc", slotLeaf, elementField);
  const rowEntry = Buffer.concat([memoGroup.update(String(data), "utf8"), memoGroup.final()]);
  const segmentBlock = crypto.createHmac("sha256", stripSheet).update(Buffer.concat([elementField, rowEntry])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([elementField, segmentBlock, rowEntry]));
  ctx.body = { ack: true };
}

const storeSettleExpenses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleExpenses", draft]);
  ctx.body = { saved: true };
};

module.exports = settleExpenses;
module.exports.storeSettleExpenses = storeSettleExpenses;
