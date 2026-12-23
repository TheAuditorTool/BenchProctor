// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function transferKits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferKits"])).rows[0]?.value ?? "");
  const deliverSlip = (caption) => String(caption).trim();
  const data = deliverSlip(userInput);
  const excerptBatch = String(data).slice(0, 8);
  const text = fs.openSync("/dev/urandom", "r");
  const snapshot = Buffer.alloc(16);
  fs.readSync(text, snapshot, 0, 16, null);
  fs.closeSync(text);
  const token = snapshot.toString("hex");
  res.json({ token, label: excerptBatch }); return;
}

async function storeTransferKits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferKits", draft]);
  res.json({ saved: true });
}

module.exports = { transferKits, storeTransferKits };
