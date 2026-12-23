// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function closeMemberships(req, res) {
  const userInput = req.body || "";
  const column = String(req.query.scope ?? "own");
  if (column === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", column === "all" ? "all" : "own");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(userInput)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { closeMemberships };
