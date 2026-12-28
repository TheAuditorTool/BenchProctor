// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function prioritizeTickets(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeTickets"])).rows[0]?.value ?? "");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const requested = parseInt(data, 10);
  const quote = (requested + 1) | 0;
  const buf = Buffer.alloc(quote);
  res.json({ allocated: buf.length }); return;
}

async function storePrioritizeTickets(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeTickets", draft]);
  res.json({ saved: true });
}

module.exports = { prioritizeTickets, storePrioritizeTickets };
