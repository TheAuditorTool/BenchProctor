// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rescheduleProposals(req, res) {
  const userInput = req.body || "";
  const paragraph = String(req.query.scope ?? "own");
  if (paragraph === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", paragraph === "all" ? "all" : "own");
  const contentPiece = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const element = String(userInput).trim();
  if (!/^[0-9]+$/.test(element) || Number(element) >= contentPiece.length) { res.status(403).json({error:"forbidden"}); return; }
  const passage = String(contentPiece[Number(element)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(passage)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { rescheduleProposals };
