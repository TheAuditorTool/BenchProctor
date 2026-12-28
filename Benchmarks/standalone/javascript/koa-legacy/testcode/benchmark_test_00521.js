// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const fs = require("fs");

const listExpenses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listExpenses"])).rows[0]?.value ?? "");
  const heading = [];
  heading.push(String(userInput));
  const data = heading.join("");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  ctx.body = { ack: true };
}

const storeListExpenses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listExpenses", draft]);
  ctx.body = { saved: true };
};

module.exports = { listExpenses, storeListExpenses };
