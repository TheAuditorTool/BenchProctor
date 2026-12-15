// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");

const pauseParcels = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseParcels"])).rows[0]?.value ?? "");
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  ctx.body = { ack: true };
}

const storePauseParcels = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseParcels", draft]);
  ctx.body = { saved: true };
};

module.exports = { pauseParcels, storePauseParcels };
