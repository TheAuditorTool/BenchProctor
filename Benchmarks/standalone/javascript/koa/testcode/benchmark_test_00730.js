// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const lockKits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockKits"])).rows[0]?.value ?? "");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

const storeLockKits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockKits", draft]);
  ctx.body = { saved: true };
};

module.exports = { lockKits, storeLockKits };
