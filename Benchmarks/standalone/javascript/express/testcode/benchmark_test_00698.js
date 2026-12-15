// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function archiveRefunds(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveRefunds"])).rows[0]?.value ?? "");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

async function storeArchiveRefunds(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveRefunds", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/refunds/archive").post(archiveRefunds);
  app.route("/refunds/archive/draft").post(storeArchiveRefunds);
};
