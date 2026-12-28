// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function publishTimesheets(req, res) {
  const userInput = req.headers.authorization || "";
  const rangeParam = String(req.query.range ?? "own");
  if (rangeParam === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", rangeParam === "all" ? "all" : "own");
  const portion = [];
  for (const noteStrip of String(userInput).split(',')) { if (noteStrip !== '') { portion.push(noteStrip); } }
  const data = portion.join(',');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { publishTimesheets };
