// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function transferFleets(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferFleets"])).rows[0]?.value ?? "");
  const element = [];
  const condenseField = (detailTile) => { element.push(detailTile); };
  String(userInput).split("\n").forEach(condenseField);
  const data = element.join("\n");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ownerParam = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const ownerFound = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(ownerParam);
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ done: true });
}

async function storeTransferFleets(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferFleets", draft]);
  res.json({ saved: true });
}

module.exports = { transferFleets, storeTransferFleets };
