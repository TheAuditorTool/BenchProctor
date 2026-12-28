// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const tls = require("tls");
const express = require("express");

async function schedulePayouts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:schedulePayouts"])).rows[0]?.value ?? "");
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const element = String(userInput);
  const rowPart = Object.freeze({ payload: element, size: Buffer.byteLength(element) });
  if (rowPart.size > 1048576) { throw new RangeError("payload too large"); }
  const data = rowPart.payload;
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

async function storeSchedulePayouts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:schedulePayouts", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/schedule", schedulePayouts);
router.post("/schedule/draft", storeSchedulePayouts);
module.exports = router;
