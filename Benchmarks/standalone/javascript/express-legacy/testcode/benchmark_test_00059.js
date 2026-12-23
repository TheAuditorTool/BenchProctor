// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function transferBenefits(req, res) {
  const userInput = req.body || "";
  const quote = String(req.query.folder ?? "");
  if (quote) {
    const remarkRow = Number.parseInt(String(quote), 10);
    const passage = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [remarkRow, String((req.session && req.session.user) || "")])).rows[0];
    if (!passage) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(passage.id));
  }
  const data = String(userInput).split(",").map((column) => column.trim()).join(",");
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { transferBenefits };
