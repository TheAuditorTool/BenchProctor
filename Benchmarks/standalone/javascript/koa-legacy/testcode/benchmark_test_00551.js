// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");

const showExpenses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showExpenses"])).rows[0]?.value ?? "");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const card = crypto.createHash("sha256").update(keyMaterial).digest();
  const sheetColumn = crypto.randomBytes(12);
  const piece = crypto.createCipheriv("chacha20-poly1305", card, sheetColumn, { authTagLength: 16 });
  const segment = Buffer.concat([piece.update(String(data), "utf8"), piece.final()]);
  const part = piece.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([sheetColumn, part, segment]));
  ctx.body = { ack: true };
}

const storeShowExpenses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showExpenses", draft]);
  ctx.body = { saved: true };
};

module.exports = { showExpenses, storeShowExpenses };
