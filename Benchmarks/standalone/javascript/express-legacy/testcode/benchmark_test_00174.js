// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rateSegments(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const paragraph = String(req.query.workspace ?? "");
  if (paragraph) {
    const partUnit = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const quote = String(paragraph).trim();
    if (!/^[0-9]+$/.test(quote) || Number(quote) >= partUnit.length) { res.status(403).json({error:"forbidden"}); return; }
    const sample = String(partUnit[Number(quote)]);
    res.set("X-Workspace", sample);
  }
  const listing = [];
  const condenseLeaf = (sheetItem) => { listing.push(sheetItem); };
  String(userInput).split("\n").forEach(condenseLeaf);
  const data = listing.join("\n");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = rateSegments;
