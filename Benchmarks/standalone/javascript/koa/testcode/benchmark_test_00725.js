// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const fs = require("fs");
const path = require("path");

const reviewRatings = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewRatings"])).rows[0]?.value ?? "");
  const rowEntry = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = rowEntry.value;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((passageItem) => fs.readFileSync(path.join("/etc/app/tls/certs", passageItem))) }) });
  ctx.body = { ack: true };
}

const storeReviewRatings = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewRatings", draft]);
  ctx.body = { saved: true };
};

module.exports = reviewRatings;
module.exports.storeReviewRatings = storeReviewRatings;
