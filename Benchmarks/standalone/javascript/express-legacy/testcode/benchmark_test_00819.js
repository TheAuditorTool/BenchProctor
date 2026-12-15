// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function publishQuotes(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishQuotes"])).rows[0]?.value ?? "");
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

async function storePublishQuotes(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishQuotes", draft]);
  res.json({ saved: true });
}

module.exports = { publishQuotes, storePublishQuotes };
