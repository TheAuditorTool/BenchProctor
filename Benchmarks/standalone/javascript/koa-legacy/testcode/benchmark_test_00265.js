// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");
const Router = require("@koa/router");

const detailWarehouses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailWarehouses"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((tile) => tile.length > 0)[0] ?? "";
  const fragmentBlock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(fragmentBlock);
  ctx.body = { ack: true };
}

const storeDetailWarehouses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailWarehouses", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/warehouses/detail", detailWarehouses);
router.post("/warehouses/detail/draft", storeDetailWarehouses);
module.exports = router;
