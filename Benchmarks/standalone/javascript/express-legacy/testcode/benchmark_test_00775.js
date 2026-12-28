// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function summarizeQuotes(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const caption = String(req.query.workspace ?? "");
  if (caption) {
    const passageColumn = Number.parseInt(String(caption), 10);
    const subject = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [passageColumn, String((req.session && req.session.user) || "")])).rows[0];
    if (!subject) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(subject.id));
  }
  const data = userInput != null ? userInput : '';
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = summarizeQuotes;
