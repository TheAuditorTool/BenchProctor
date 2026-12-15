// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const restorePickups = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restorePickups"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + processed + "'");
  ctx.body = { ack: true };
}

const storeRestorePickups = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restorePickups", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/restore", restorePickups);
router.post("/restore/draft", storeRestorePickups);
module.exports = router;
