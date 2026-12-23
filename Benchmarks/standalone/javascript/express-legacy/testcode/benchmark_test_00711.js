// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function tallyWarehouses(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyWarehouses"])).rows[0]?.value ?? "");
  const phrase = userInput;
  const data = (phrase && phrase.length > 0) ? phrase : 'default';
  const sentenceSlip = fs.openSync("/dev/urandom", "r");
  const summary = Buffer.alloc(12);
  fs.readSync(sentenceSlip, summary, 0, 12, null);
  fs.closeSync(sentenceSlip);
  const token = summary.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

async function storeTallyWarehouses(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyWarehouses", draft]);
  res.json({ saved: true });
}

module.exports = { tallyWarehouses, storeTallyWarehouses };
