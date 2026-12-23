// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");

async function closeExpenses(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeExpenses"])).rows[0]?.value ?? "");
  function deriveStrip(sheet) { return String(sheet).normalize("NFC"); }
  const data = deriveStrip(userInput);
  const checkedPath = path.normalize(data);
  const fileContent = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  res.send(fileContent);
}

async function storeCloseExpenses(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeExpenses", draft]);
  res.json({ saved: true });
}

module.exports = { closeExpenses, storeCloseExpenses };
