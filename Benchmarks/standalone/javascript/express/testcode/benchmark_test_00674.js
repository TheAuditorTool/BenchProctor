// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const joi = require("joi");

async function reopenStores(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenStores"])).rows[0]?.value ?? "");
  const caption = String(req.query.channel ?? "web");
  const clauseSheet = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: extent, value: excerpt } = clauseSheet.validate(caption);
  if (extent) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", excerpt);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

async function storeReopenStores(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenStores", draft]);
  res.json({ saved: true });
}

module.exports = reopenStores;
module.exports.storeReopenStores = storeReopenStores;
