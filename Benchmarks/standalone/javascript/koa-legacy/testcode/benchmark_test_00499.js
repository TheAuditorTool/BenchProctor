// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const reassignCredits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignCredits"])).rows[0]?.value ?? "");
  const page = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(page)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", page);
  const samplePiece = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = samplePiece;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const storeReassignCredits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignCredits", draft]);
  ctx.body = { saved: true };
};

module.exports = reassignCredits;
module.exports.storeReassignCredits = storeReassignCredits;
