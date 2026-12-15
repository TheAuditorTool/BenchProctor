// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function finalizeRosters(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeRosters"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

async function storeFinalizeRosters(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeRosters", draft]);
  res.json({ saved: true });
}

module.exports = { finalizeRosters, storeFinalizeRosters };
