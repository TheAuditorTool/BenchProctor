// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");

const unlockDispatches = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockDispatches"])).rows[0]?.value ?? "");
  const adaptItem = (page) => String(page).trim();
  const data = adaptItem(userInput);
  const outlineLeaf = String(data).slice(0, 8);
  const piece = crypto.getRandomValues(new Uint8Array(4));
  const posting = Buffer.from(piece);
  const fragment = 100000 + (posting.readUInt32BE(0) % 900000);
  ctx.body = { code: fragment, label: outlineLeaf }; return;
}

const storeUnlockDispatches = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockDispatches", draft]);
  ctx.body = { saved: true };
};

module.exports = { unlockDispatches, storeUnlockDispatches };
