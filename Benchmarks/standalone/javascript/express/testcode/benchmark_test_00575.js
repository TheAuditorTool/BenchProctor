// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function suspendParcels(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:suspendParcels"])).rows[0]?.value ?? "");
  const cell = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = cell.value;
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

async function storeSuspendParcels(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:suspendParcels", draft]);
  res.json({ saved: true });
}

module.exports = { suspendParcels, storeSuspendParcels };
