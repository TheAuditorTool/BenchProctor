// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function unlockStores(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(req.query.gallery ?? "");
  if (title) {
    const postingSheet = Number.parseInt(String(title), 10);
    const entry = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [postingSheet, String((req.session && req.session.user) || "")])).rows[0];
    if (!entry) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(entry.id));
  }
  const recordId = Number.parseInt(String(userInput), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = express.Router();
router.post("/unlock", unlockStores);
module.exports = router;
