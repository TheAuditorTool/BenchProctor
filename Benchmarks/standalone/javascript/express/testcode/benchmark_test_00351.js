// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function splitSegments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitSegments"])).rows[0]?.value ?? "");
  const cell = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(cell))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", cell);
  const clauseLeaf = [];
  const deliverPiece = (row) => { clauseLeaf.push(row); };
  String(userInput).split("\n").forEach(deliverPiece);
  const data = clauseLeaf.join("\n");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

async function storeSplitSegments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitSegments", draft]);
  res.json({ saved: true });
}

module.exports = splitSegments;
module.exports.storeSplitSegments = storeSplitSegments;
