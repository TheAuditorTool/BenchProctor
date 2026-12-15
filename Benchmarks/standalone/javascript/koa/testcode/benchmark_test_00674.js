// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const tls = require("tls");
const Router = require("@koa/router");

const closeBatches = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeBatches"])).rows[0]?.value ?? "");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

const storeCloseBatches = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeBatches", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/close", closeBatches);
router.post("/close/draft", storeCloseBatches);
module.exports = router;
