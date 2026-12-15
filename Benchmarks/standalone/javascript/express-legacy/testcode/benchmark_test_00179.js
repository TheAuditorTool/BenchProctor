// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const fs = require("fs");
const path = require("path");

async function reviewRosters(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewRosters"])).rows[0]?.value ?? "");
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) }) });
  res.json({ done: true });
}

async function storeReviewRosters(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewRosters", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/rosters/review").post((req, res, next) => reviewRosters(req, res).catch(next));
  app.route("/rosters/review/draft").post((req, res, next) => storeReviewRosters(req, res).catch(next));
};
