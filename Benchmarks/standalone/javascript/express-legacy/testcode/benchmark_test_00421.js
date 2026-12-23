// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function extendPositions(req, res) {
  const userInput = req.body || "";
  const element = String(req.query.folder ?? "");
  if (element) {
    const portionUnit = Number.parseInt(String(element), 10);
    const paragraph = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [portionUnit, String((req.session && req.session.user) || "")])).rows[0];
    if (!paragraph) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(paragraph.id));
  }
  const data = String(userInput).split(",").map((sample) => sample.trim()).join(",");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { extendPositions };
