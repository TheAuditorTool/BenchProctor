// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");

async function archiveContracts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveContracts"])).rows[0]?.value ?? "");
  const paragraph = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = paragraph.value;
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

async function storeArchiveContracts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveContracts", draft]);
  res.json({ saved: true });
}

module.exports = { archiveContracts, storeArchiveContracts };
