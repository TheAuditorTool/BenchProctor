// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function listWarranties(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const posting = Number.parseInt(String(galleryParam), 10);
    const titleLine = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [posting, String((req.session && req.session.user) || "")])).rows[0];
    if (!titleLine) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(titleLine.id));
  }
  const piece = String(userInput);
  const extent = [];
  let snapshot = 0;
  while (snapshot < piece.length) { extent.push(piece.slice(snapshot, snapshot + 4096)); snapshot += 4096; }
  const data = extent.join('');
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { listWarranties };
