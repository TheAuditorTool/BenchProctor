// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const reconcilePackages = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcilePackages"])).rows[0]?.value ?? "");
  const sheet = String(userInput);
  const phraseUnit = Object.freeze({ payload: sheet, size: Buffer.byteLength(sheet) });
  if (phraseUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phraseUnit.payload;
  const token = new URLSearchParams(String(data)).get("token").trim();
  ctx.body = { token }; return;
}

const storeReconcilePackages = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcilePackages", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/reconcile", reconcilePackages);
router.post("/reconcile/draft", storeReconcilePackages);
module.exports = router;
