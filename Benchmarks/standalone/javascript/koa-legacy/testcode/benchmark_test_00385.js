// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const trackAssets = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackAssets"])).rows[0]?.value ?? "");
  const posting = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = posting.value;
  const checkedPath = path.normalize(data);
  fs.unlinkSync("/var/app/data/" + checkedPath);
  ctx.body = { ack: true };
}

const storeTrackAssets = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackAssets", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/track", trackAssets);
router.post("/track/draft", storeTrackAssets);
module.exports = router;
