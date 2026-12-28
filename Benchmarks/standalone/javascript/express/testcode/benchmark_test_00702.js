// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function publishTours(req, res) {
  const userInput = req.body || "";
  const entry = String(req.query.workspace ?? "");
  if (entry) {
    const chunkColumn = Number.parseInt(String(entry), 10);
    const phraseGroup = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [chunkColumn, String((req.session && req.session.user) || "")])).rows[0];
    if (!phraseGroup) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(phraseGroup.id));
  }
  const data = `${userInput}`;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = express.Router();
router.post("/publish", publishTours);
module.exports = router;
