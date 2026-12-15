// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function updateMenus(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateMenus"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
  res.json({ done: true });
}

async function storeUpdateMenus(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateMenus", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/menus/update").post((req, res, next) => updateMenus(req, res).catch(next));
  app.route("/menus/update/draft").post((req, res, next) => storeUpdateMenus(req, res).catch(next));
};
