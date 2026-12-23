// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");

async function pauseRefunds(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseRefunds"])).rows[0]?.value ?? "");
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const snapshot = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const cellPart = String(folderParam).trim();
    if (!/^[0-9]+$/.test(cellPart) || Number(cellPart) >= snapshot.length) { res.status(403).json({error:"forbidden"}); return; }
    const piece = String(snapshot[Number(cellPart)]);
    res.set("X-Folder", piece);
  }
  const data = nodeUtil.format("%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

async function storePauseRefunds(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseRefunds", draft]);
  res.json({ saved: true });
}

module.exports = { pauseRefunds, storePauseRefunds };
