// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const finalizePurchases = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizePurchases"])).rows[0]?.value ?? "");
  const title = userInput;
  const data = (title && title.length > 0) ? title : 'default';
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const storeFinalizePurchases = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizePurchases", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/purchases/finalize", finalizePurchases);
router.post("/purchases/finalize/draft", storeFinalizePurchases);
module.exports = router;
