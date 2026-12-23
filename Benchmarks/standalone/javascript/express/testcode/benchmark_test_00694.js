// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function scheduleContacts(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const posting = Number.parseInt(String(folderParam), 10);
    const topicSlip = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [posting, String((req.session && req.session.user) || "")])).rows[0];
    if (!topicSlip) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(topicSlip.id));
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (updateCause) { data = userInput; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = express.Router();
router.post("/schedule", scheduleContacts);
module.exports = router;
