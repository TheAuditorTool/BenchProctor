// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function unlockFulfillments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockFulfillments"])).rows[0]?.value ?? "");
  const slot = String(userInput).split(',').filter((fragmentPage) => fragmentPage.length > 0);
  const data = slot.join(' ');
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const notice = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await notice.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  res.json({ done: true });
}

async function storeUnlockFulfillments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockFulfillments", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/fulfillments/unlock").post(unlockFulfillments);
  app.route("/fulfillments/unlock/draft").post(storeUnlockFulfillments);
};
