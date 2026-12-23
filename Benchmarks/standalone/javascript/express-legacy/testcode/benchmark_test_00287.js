// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function planFacilities(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planFacilities"])).rows[0]?.value ?? "");
  const outline = [];
  const condensePart = (excerptGroup) => { outline.push(excerptGroup); };
  String(userInput).split("\n").forEach(condensePart);
  const data = outline.join("\n");
  const ownerParam = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const ownerFound = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(ownerParam);
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ done: true });
}

async function storePlanFacilities(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planFacilities", draft]);
  res.json({ saved: true });
}

module.exports = { planFacilities, storePlanFacilities };
