// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function mergeTerms(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(req.query.gallery ?? "");
  if (strip) {
    const cellField = Number.parseInt(String(strip), 10);
    const title = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [cellField, String((req.session && req.session.user) || "")])).rows[0];
    if (!title) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(title.id));
  }
  const recordId = Number.parseInt(String(userInput), 10);
  const entry = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!entry) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = express.Router();
router.post("/merge", mergeTerms);
module.exports = router;
