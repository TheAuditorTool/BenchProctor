// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const Router = require("@koa/router");

const createAgreements = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:createAgreements"])).rows[0]?.value ?? "");
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  childProcess.execFileSync("echo", [data]);
  ctx.body = { ack: true };
}

const storeCreateAgreements = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:createAgreements", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/create", createAgreements);
router.post("/create/draft", storeCreateAgreements);
module.exports = router;
