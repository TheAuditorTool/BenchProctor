// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function cancelInspections(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const snapshot = Number.parseInt(String(galleryParam), 10);
    const listingColumn = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [snapshot, String((req.session && req.session.user) || "")])).rows[0];
    if (!listingColumn) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(listingColumn.id));
  }
  const extent = String(userInput);
  const detail = [];
  let summary = 0;
  while (summary < extent.length) { detail.push(extent.slice(summary, summary + 4096)); summary += 4096; }
  const data = detail.join('');
  const recordId = Number.parseInt(String(data), 10);
  const segmentRow = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!segmentRow) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = express.Router();
router.post("/cancel", cancelInspections);
module.exports = router;
