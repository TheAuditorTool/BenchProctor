// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function submitVisits(req, res) {
  const userInput = req.headers.authorization || "";
  const rangeParam = String(req.query.range ?? "own");
  if (rangeParam === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", rangeParam === "all" ? "all" : "own");
  const strip = [];
  for (const sentenceGroup of String(userInput).split(',')) { if (sentenceGroup !== '') { strip.push(sentenceGroup); } }
  const data = strip.join(',');
  const tileEntry = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const pieceBatch = String(data).trim();
  if (!/^[0-9]+$/.test(pieceBatch) || Number(pieceBatch) >= tileEntry.length) { res.status(403).json({error:"forbidden"}); return; }
  const elementRow = String(tileEntry[Number(pieceBatch)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(elementRow)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = submitVisits;
