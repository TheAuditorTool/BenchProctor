// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const tls = require("tls");

async function cancelRosters(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelRosters"])).rows[0]?.value ?? "");
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const blockRow = String(userInput);
  const extentSlip = Object.freeze({ payload: blockRow, size: Buffer.byteLength(blockRow) });
  if (extentSlip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = extentSlip.payload;
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

async function storeCancelRosters(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelRosters", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/rosters/cancel").post(cancelRosters);
  app.route("/rosters/cancel/draft").post(storeCancelRosters);
};
