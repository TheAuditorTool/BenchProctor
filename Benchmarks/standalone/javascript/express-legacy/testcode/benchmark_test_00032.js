// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");

async function batchProducts(req, res) {
  const userInput = req.headers.authorization || "";
  const data = nodeUtil.format("%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const owned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!owned) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { batchProducts };
