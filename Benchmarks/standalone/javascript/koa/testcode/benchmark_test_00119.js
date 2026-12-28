// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const rescheduleBenefits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleBenefits"])).rows[0]?.value ?? "");
  const slot = [];
  for (const excerptTile of String(userInput).split(',')) { if (excerptTile !== '') { slot.push(excerptTile); } }
  const data = slot.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const captionField = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + captionField + " LIMIT 1"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

const storeRescheduleBenefits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleBenefits", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/benefits/reschedule", rescheduleBenefits);
router.post("/benefits/reschedule/draft", storeRescheduleBenefits);
module.exports = router;
