// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");
const Router = require("@koa/router");

const extendLocations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendLocations"])).rows[0]?.value ?? "");
  const remarkStrip = String(userInput);
  let data;
  switch (remarkStrip.startsWith('{') ? 'json' : 'text') {
    case 'json': data = remarkStrip.normalize('NFC'); break;
    default: data = remarkStrip; break;
  }
  const pagePart = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(pagePart);
  ctx.body = { ack: true };
}

const storeExtendLocations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendLocations", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/locations/extend", extendLocations);
router.post("/locations/extend/draft", storeExtendLocations);
module.exports = router;
