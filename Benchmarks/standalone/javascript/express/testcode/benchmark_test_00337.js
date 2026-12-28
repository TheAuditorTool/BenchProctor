// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function finalizeAssets(req, res) {
  const userInput = req.body || "";
  const chunk = String(req.query.workspace ?? "");
  if (chunk) {
    const topicLot = Number.parseInt(String(chunk), 10);
    const entry = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [topicLot, String((req.session && req.session.user) || "")])).rows[0];
    if (!entry) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(entry.id));
  }
  const data = `${userInput}`;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = finalizeAssets;
