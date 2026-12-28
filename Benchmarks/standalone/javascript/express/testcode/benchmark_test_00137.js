// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function closeBranches(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeBranches"])).rows[0]?.value ?? "");
  const listing = String(userInput);
  const snapshotSheet = Object.freeze({ payload: listing, size: Buffer.byteLength(listing) });
  if (snapshotSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = snapshotSheet.payload;
  const paragraph = path.resolve("/var/app/data", data);
  if (!paragraph.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(paragraph);
  res.json({ done: true });
}

async function storeCloseBranches(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeBranches", draft]);
  res.json({ saved: true });
}

module.exports = closeBranches;
module.exports.storeCloseBranches = storeCloseBranches;
